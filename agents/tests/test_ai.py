import unittest
from unittest.mock import MagicMock, patch
import os
import sys

# Add the project root to sys.path to allow imports from agents.shared
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), '../..')))

from agents.shared.ai import generate_text

class TestAIUtility(unittest.TestCase):
    @patch('google.generativeai.GenerativeModel')
    @patch('google.generativeai.configure')
    @patch.dict(os.environ, {"GEMINI_API_KEY": "test-api-key"})
    def test_generate_text_success(self, mock_configure, mock_model_class):
        # Setup mock
        mock_model = MagicMock()
        mock_model_class.return_value = mock_model
        mock_response = MagicMock()
        mock_response.text = "Mocked AI response"
        mock_model.generate_content.return_value = mock_response
        
        prompt = "Hello, world!"
        response = generate_text(prompt)
        
        self.assertEqual(response, "Mocked AI response")
        mock_configure.assert_called_once_with(api_key="test-api-key")
        mock_model_class.assert_called_once_with(model_name="gemini-1.5-flash")

    @patch.dict(os.environ, {}, clear=True)
    def test_generate_text_no_api_key(self):
        with self.assertRaisesRegex(ValueError, "GEMINI_API_KEY is not defined"):
            generate_text("Hello")

    def test_generate_text_empty_prompt(self):
        with patch.dict(os.environ, {"GEMINI_API_KEY": "test-api-key"}):
            with self.assertRaisesRegex(ValueError, "Prompt cannot be empty"):
                generate_text("")

if __name__ == '__main__':
    unittest.main()
