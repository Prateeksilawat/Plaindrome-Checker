import React, { useState } from "react";

const PalindromeChecker = () => {
  const [text, setText] = useState("")
  const [message, setMessage] = useState("")
  const [reversValue, setReversValue] = useState("")
  const [isPalindrome, setIsPalindrome] = useState(null) 

    const handleChange = (event) => {
    setText(event.target.value);
  };

  const handleCheck = () => {
    const lowercaseText = text.toLowerCase();
    let cleanText = "";

    // Remove all characters that are not letters or numbers
    for (let i = 0; i < lowercaseText.length; i++) {
      const currentChar = lowercaseText[i];
      if (
        (currentChar >= "a" && currentChar <= "z") ||
        (currentChar >= "0" && currentChar <= "9")
      ) {
        cleanText = cleanText + currentChar;
      }
    }

    // Validation for input
    if (cleanText.length === 0) {
      setMessage("Please enter a valid value.");
      setReversValue("");
      setIsPalindrome(null);
      return;
    }

    
    let reversed = "";
    for (let i = cleanText.length - 1; i >= 0; i--) {
      reversed =  reversed + cleanText[i];
    }

    setReversValue(reversed); 

    // Two-pointer 
    let left = 0;
    let right = cleanText.length - 1;
    let isWordPalindrome = true;

    while (left < right) {
      if (cleanText[left] !== cleanText[right]) {
        isWordPalindrome = false;
        break;
      }
      left++;
      right--;
    }

     // message and color state
  if (isWordPalindrome) {
    setMessage(`${cleanText} is a palindrome `);
    setIsPalindrome(true); 
  } else {
    setMessage(`${cleanText} is not a palindrome`);
    setIsPalindrome(false); 
  }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-blue-400">
      <div className="bg-white rounded-2xl shadow-md p-6 w-full max-w-sm">
        <h1 className="text-2xl font-semibold mb-4 text-center">
          Palindrome Checker
        </h1>

        <input
          type="text"
          value={text}
           onChange={handleChange} 
          placeholder="Enter Value"
          className="w-full border border-gray-300 rounded-lg p-2 mb-4 outline-none focus:ring-2 focus:ring-blue-400"
        />

        <button
          onClick={handleCheck}
          className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition"
        >
          Check
        </button>

        {message && (
          <div className="mt-4 text-center">
            <p
              className={`text-2xl font-bold mb-2 ${
                isPalindrome === true
                  ? "text-green-600"
                  : isPalindrome === false
                  ? "text-red-600"
                  : "text-gray-800"
              }`}
            >
              {message}
            </p>
            {reversValue && (
              <p className="text-gray-600">
                <strong>Reversed Value:</strong> {reversValue}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default PalindromeChecker;
