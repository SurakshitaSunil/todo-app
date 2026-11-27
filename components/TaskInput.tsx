"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { MAX_TITLE_LENGTH } from "@/lib/taskStore";
import { PlusIcon } from "./Icons";

interface TaskInputProps {
  /** Returns true if the task was added. */
  onAdd: (title: string) => boolean;
}

export default function TaskInput({ onAdd }: TaskInputProps) {
  const [value, setValue] = useState("");
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const inputId = useId();
  const errorId = useId();

  // A <form> gives us "press Enter to add" for free.
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!value.trim()) {
      setError("Please type a task before adding it.");
      inputRef.current?.focus();
      return;
    }
    if (onAdd(value)) {
      setValue("");
      setError(null);
    }
    inputRef.current?.focus();
  }

  const remaining = MAX_TITLE_LENGTH - value.length;

  return (
    <form className="card task-input" onSubmit={handleSubmit} noValidate>
      <label htmlFor={inputId} className="sr-only">
        New task
      </label>
      <div className="task-input__row">
        <input
          ref={inputRef}
          id={inputId}
          className={`task-input__field${error ? " task-input__field--error" : ""}`}
          type="text"
          placeholder="What do you need to get done?"
          value={value}
          maxLength={MAX_TITLE_LENGTH}
          autoComplete="off"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          onChange={(e) => {
            setValue(e.target.value);
            if (error) setError(null);
          }}
        />
        <button type="submit" className="btn btn--primary">
          <PlusIcon size={18} strokeWidth={2.5} />
          <span>Add Task</span>
        </button>
      </div>
      <div className="task-input__meta">
        <p id={errorId} className="task-input__error" role="alert">
          {error}
        </p>
        {remaining <= 30 && (
          <p className="task-input__count" aria-live="polite">
            {remaining} characters left
          </p>
        )}
      </div>
    </form>
  );
}
