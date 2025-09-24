import React, { useState, useRef, useEffect } from 'react';
import './ChatBot.css';

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [userData, setUserData] = useState({
    name: '',
    phone: '',
    email: '',
    childClass: '',
    query: ''
  });
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      // Initial bot message
      setTimeout(() => {
        addBotMessage("Hello! 👋 Welcome to Divine Grace International School. I'm here to help you with information about our school. How can I assist you today?");
        setTimeout(() => {
          addBotMessage("Please tell me your name so I can provide you with personalized assistance.");
        }, 1000);
      }, 500);
    }
  }, [isOpen]);

  const addBotMessage = (text) => {
    setMessages(prev => [...prev, { type: 'bot', text, timestamp: new Date() }]);
  };

  const addUserMessage = (text) => {
    setMessages(prev => [...prev, { type: 'user', text, timestamp: new Date() }]);
  };

  const handleUserInput = (input) => {
    addUserMessage(input);
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      processUserInput(input);
    }, 1000);
  };

  const processUserInput = (input) => {
    const lowerInput = input.toLowerCase();

    switch (currentStep) {
      case 0: // Name
        setUserData(prev => ({ ...prev, name: input }));
        addBotMessage(`Nice to meet you, ${input}! 😊`);
        setTimeout(() => {
          addBotMessage("Could you please share your phone number so we can contact you with more details?");
        }, 1000);
        setCurrentStep(1);
        break;

      case 1: // Phone
        setUserData(prev => ({ ...prev, phone: input }));
        addBotMessage("Thank you! 📱");
        setTimeout(() => {
          addBotMessage("What's your email address? (optional)");
        }, 1000);
        setCurrentStep(2);
        break;

      case 2: // Email
        setUserData(prev => ({ ...prev, email: input }));
        addBotMessage("Great! 📧");
        setTimeout(() => {
          addBotMessage("Which class are you interested in for your child? (LKG to Class 10)");
        }, 1000);
        setCurrentStep(3);
        break;

      case 3: // Class
        setUserData(prev => ({ ...prev, childClass: input }));
        addBotMessage("Perfect! 🎓");
        setTimeout(() => {
          addBotMessage("What specific information would you like to know about our school?");
        }, 1000);
        setCurrentStep(4);
        break;

      case 4: // Query
        setUserData(prev => ({ ...prev, query: input }));
        addBotMessage("Thank you for your query! 🤔");
        setTimeout(() => {
          provideSchoolInfo(lowerInput);
        }, 1000);
        setCurrentStep(5);
        break;

      default:
        provideSchoolInfo(lowerInput);
        break;
    }
  };

  const saveUserDataToServer = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/chat-leads', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData)
      });

      const data = await response.json();
      if (data.success) {
        console.log('Chat lead data saved successfully');
      } else {
        console.error('Failed to save chat lead data');
      }
    } catch (error) {
      console.error('Error saving chat lead data:', error);
    }
  };

  const provideSchoolInfo = (query) => {
    let response = "";

    if (query.includes('admission') || query.includes('apply') || query.includes('enroll')) {
      response = "🎓 **Admissions are open for 2025-26!**\n\n• Classes: LKG to Class 10\n• Early Bird Discount till January 31st, 2025\n• Limited seats available\n• World-class education & facilities\n\nWould you like to apply now?";
    } else if (query.includes('fee') || query.includes('cost') || query.includes('price')) {
      response = "💰 **Fee Structure:**\n\n• Varies by class level\n• Includes quality education, facilities, and activities\n• Flexible payment options available\n• Early bird discounts for early admissions\n\nContact us for detailed fee structure!";
    } else if (query.includes('facility') || query.includes('infrastructure') || query.includes('campus')) {
      response = "🏫 **Our Facilities:**\n\n• Modern classrooms with smart boards\n• Well-equipped science & computer labs\n• Large playground & sports facilities\n• Library with extensive book collection\n• Transportation services\n• Medical room & first aid\n• CCTV surveillance for safety";
    } else if (query.includes('academic') || query.includes('curriculum') || query.includes('study')) {
      response = "📚 **Academic Excellence:**\n\n• CBSE curriculum\n• Experienced & qualified teachers\n• Small class sizes for individual attention\n• Regular assessments & progress reports\n• Extra-curricular activities\n• Focus on holistic development";
    } else if (query.includes('transport') || query.includes('bus') || query.includes('pickup')) {
      response = "🚌 **Transportation Services:**\n\n• Safe & comfortable school buses\n• Experienced drivers & attendants\n• GPS tracking for safety\n• Multiple pickup points\n• Affordable transport fees\n\nContact us for route details!";
    } else if (query.includes('contact') || query.includes('call') || query.includes('visit')) {
      response = "📞 **Contact Information:**\n\n• **Phone:** +91 83675 74737\n• **Email:** info@divinegrace.edu.in\n• **Address:** Divine Grace International School, Cheeryala\n• **Timings:** Monday to Friday, 8:00 AM - 3:00 PM\n\nFeel free to call or visit us!";
    } else {
      response = "🌟 **About Divine Grace International School:**\n\nWe are committed to providing excellence in education while fostering character development and leadership skills in every student.\n\n• Established institution with proven track record\n• Focus on academic excellence & moral values\n• Safe & nurturing environment\n• Modern facilities & experienced faculty\n\nWhat specific aspect would you like to know more about?";
    }

    addBotMessage(response);
    
    setTimeout(() => {
      addBotMessage("For more detailed information and to speak with our admission counselor, please call us:");
      setTimeout(() => {
        addBotMessage(
          <div className="whatsapp-contact">
            <span>📱 <strong>+91 83675 74737</strong></span>
            <button 
              className="whatsapp-btn"
              onClick={() => window.open('https://wa.me/918367574737?text=Hi! I am interested in Divine Grace International School. Can you please provide more information?', '_blank')}
            >
              💬 Chat on WhatsApp
            </button>
          </div>
        );
      }, 1000);
    }, 2000);

    // Store user data to server
    saveUserDataToServer();
  };

  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const input = e.target.message.value.trim();
    if (input) {
      handleUserInput(input);
      e.target.message.value = '';
    }
  };

  return (
    <div className="chatbot-container">
      {/* Floating Chat Icon */}
      <div className="chat-icon" onClick={toggleChat}>
        {isOpen ? '✕' : '💬'}
      </div>

      {/* Chat Window */}
      {isOpen && (
        <div className="chat-window">
          <div className="chat-header">
            <div className="chat-title">
              <span className="bot-avatar">🤖</span>
              <div>
                <h3>DGIS Assistant</h3>
                <p>Online</p>
              </div>
            </div>
            <button className="close-btn" onClick={toggleChat}>✕</button>
          </div>

          <div className="chat-messages">
            {messages.map((message, index) => (
              <div key={index} className={`message ${message.type}`}>
                <div className="message-content">
                  {message.text}
                </div>
                <div className="message-time">
                  {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="message bot">
                <div className="typing-indicator">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <form className="chat-input" onSubmit={handleSubmit}>
            <input
              type="text"
              name="message"
              placeholder="Type your message..."
              autoComplete="off"
            />
            <button type="submit">➤</button>
          </form>
        </div>
      )}
    </div>
  );
};

export default ChatBot;
