from fastapi import APIRouter, HTTPException, Depends
from sqlalchemy.orm import Session
from typing import List
from datetime import datetime

from database.db import get_db
from database.models import Chat, Message
from database.schemas import ChatResponse, ChatDetailResponse, MessageCreate, MessageResponse, TokenData
from services.auth_service import get_current_user
from services.gemini_service import gemini_service

router = APIRouter(prefix="/api/chats", tags=["chats"])


@router.post("", response_model=ChatResponse)
async def create_chat(
    current_user: TokenData = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    chat = Chat(user_id=current_user.user_id, title="New Chat")
    db.add(chat)
    db.commit()
    db.refresh(chat)
    return ChatResponse.model_validate(chat)


@router.get("", response_model=List[ChatResponse])
async def get_all_chats(
    current_user: TokenData = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    chats = (
        db.query(Chat)
        .filter(Chat.user_id == current_user.user_id)
        .order_by(Chat.updated_at.desc())
        .all()
    )
    return [ChatResponse.model_validate(c) for c in chats]


@router.get("/{chat_id}", response_model=ChatDetailResponse)
async def get_chat(
    chat_id: int,
    current_user: TokenData = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    chat = db.query(Chat).filter(Chat.id == chat_id, Chat.user_id == current_user.user_id).first()
    if not chat:
        raise HTTPException(status_code=404, detail="Chat not found")
    return ChatDetailResponse.model_validate(chat)


@router.delete("/{chat_id}")
async def delete_chat(
    chat_id: int,
    current_user: TokenData = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    chat = db.query(Chat).filter(Chat.id == chat_id, Chat.user_id == current_user.user_id).first()
    if not chat:
        raise HTTPException(status_code=404, detail="Chat not found")
    db.delete(chat)
    db.commit()
    return {"message": "Chat deleted successfully"}


@router.post("/{chat_id}/messages", response_model=MessageResponse)
async def send_message(
    chat_id: int,
    message_data: MessageCreate,
    current_user: TokenData = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    chat = db.query(Chat).filter(Chat.id == chat_id, Chat.user_id == current_user.user_id).first()
    if not chat:
        raise HTTPException(status_code=404, detail="Chat not found")

    # Save user message
    user_msg = Message(chat_id=chat_id, role="user", content=message_data.content)
    db.add(user_msg)
    db.commit()

    # Update chat title if first message
    existing_messages = db.query(Message).filter(Message.chat_id == chat_id).count()
    if existing_messages == 1:
        title = message_data.content[:60] + ("..." if len(message_data.content) > 60 else "")
        chat.title = title
        db.commit()

    # Get last 10 messages for context
    recent = (
        db.query(Message)
        .filter(Message.chat_id == chat_id)
        .order_by(Message.timestamp.desc())
        .limit(10)
        .all()
    )
    recent.reverse()

    formatted = [{"role": m.role, "content": m.content} for m in recent]

    # Get Gemini response
    ai_response = await gemini_service.get_completion(formatted)

    # Save assistant message
    assistant_msg = Message(chat_id=chat_id, role="assistant", content=ai_response)
    db.add(assistant_msg)

    # Update chat updated_at
    chat.updated_at = datetime.utcnow()
    db.commit()
    db.refresh(assistant_msg)

    return MessageResponse.model_validate(assistant_msg)
