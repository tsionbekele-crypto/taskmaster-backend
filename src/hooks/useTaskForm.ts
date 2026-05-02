import { useState } from 'react';

export const useTaskForm = (initialTitle = '', initialDescription = '') => {
  const [title, setTitle] = useState(initialTitle);
  const [description, setDescription] = useState(initialDescription);
  const [error, setError] = useState<string | null>(null);

  const handleTitleChange = (value: string) => {
    setTitle(value);
    if (value.trim().length < 3) {
      setError('Title must be at least 3 characters long');
    } else {
      setError(null);
    }
  };

  const handleDescriptionChange = (value: string) => {
    setDescription(value);
  };

  const validate = () => {
    if (title.trim().length < 3) {
      setError('Title must be at least 3 characters long');
      return false;
    }
    setError(null);
    return true;
  };

  const reset = () => {
    setTitle('');
    setDescription('');
    setError(null);
  };

  return {
    title,
    description,
    error,
    handleTitleChange,
    handleDescriptionChange,
    validate,
    reset,
  };
};
