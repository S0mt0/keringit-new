import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

export const useWelcomeScreenInput = () => {
  const [input, setInput] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const router = useRouter();

  const onSendMessage = (content: string) => {
    router.push("/c");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      onSendMessage(input.trim());
      setInput("");
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInput(e.target.value);

    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height =
        Math.min(textareaRef.current.scrollHeight, 200) + "px";
    }
  };

  useEffect(() => {
    if (textareaRef && textareaRef.current) {
      const handleFocus = () => setIsFocused(true);
      const handleBlur = () => setIsFocused(false);

      const input = textareaRef.current;
      input.addEventListener("focus", handleFocus);
      input.addEventListener("blur", handleBlur);

      return () => {
        input.removeEventListener("focus", handleFocus);
        input.removeEventListener("blur", handleBlur);
      };
    }
  }, [textareaRef]);

  return {
    handleInputChange,
    handleSubmit,
    handleKeyDown,
    isFocused,
    input,
    textareaRef,
  };
};
