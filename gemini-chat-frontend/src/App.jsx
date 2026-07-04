import { useState } from 'react'
import heroImg from './assets/hero.png'
import './App.css'
import ChatInput from './assets/Components/ChatInput'
import ChatResponse from './assets/Components/ChatResponse'
import { fetchChatResponse } from './assets/Services/api'

function App() {
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);
  const handleQuestionSubmit = async (question) => {
    setLoading(true);
    setResponse(null);
    try{
      const apiResponse = await fetchChatResponse(question);
      setResponse(apiResponse); 

    }catch(error) {
      alert("Failed to get the response")

    }finally{
      setLoading(false);
    }

  }

  return (
    <div className='App'>
      <header className='chat'>
        <h1>MyChatBot</h1>
      </header>
      <ChatInput  onSubmit={handleQuestionSubmit}/>
      <ChatResponse response={response}/>
      
    </div>
  )
}

export default App
