import { ChangeEvent, ClipboardEvent, FormEvent, KeyboardEvent } from 'react';

export type FormSubmitEvent = FormEvent<HTMLFormElement>;
export type InputChangeEvent = ChangeEvent<HTMLInputElement>;
export type TextareaChangeEvent = ChangeEvent<HTMLTextAreaElement>;
export type TextChangeEvent = ChangeEvent<HTMLTextAreaElement>;
export type InputKeyboardEvent = KeyboardEvent<HTMLInputElement>;
export type TextareaKeyboardEvent = KeyboardEvent<HTMLTextAreaElement>;
export type InputClipboardEvent = ClipboardEvent<HTMLInputElement>;