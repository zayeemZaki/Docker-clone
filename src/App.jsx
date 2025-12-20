import { useState, useEffect } from 'react';
import SideBar from "./components/SideBar";
import ChannelBar from './components/ChannelBar';
import ContentContainer from './components/ContentContainer';
import { supabase } from './supabaseClient';
import Login from './Login';

export default function App() {

  const [messages, setMessages] = useState([]);
  const [session, setSession] = useState(null);

  useEffect(() => {
    getMessages();

    // 2. Set up the listener
    const channel = supabase
      .channel('room1')
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'messages' }, (payload) => {
        console.log('New message received!', payload);
        // Challenge: What function should we call here to update the UI?
        getMessages();
      })
      .subscribe();

    // 3. Cleanup function (stops listening when the component unmounts)
    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  async function getMessages() {
    const { data, error } = await supabase
      .from('messages')
      .select('*, profiles(username, full_name)');

    if (error) {
      console.error("Error fetching messages:", error);
    } else {
      console.log("Data with profiles:", data);
      setMessages(data);
    }
  }

  async function addMessage(newMessageText) {
    const payload = {
      text: newMessageText,
      user_id: '123e4567-e89b-12d3-a456-426614174000', // Make sure this matches your profile ID exactly
      created_at: new Date().toISOString()
    }

    const { error } = await supabase // <--- Only grabbing error is fine for inserts
      .from('messages')
      .insert([payload])

    // ADD THIS BLOCK:
    if (error) {
      console.error("❌ Supabase Insert Error:", error);
      alert("Failed to save message! Check console."); // Optional: instant feedback
      return; // Stop here so we don't update the UI falsely
    }

    // Only update the UI if there was NO error
    setMessages([...messages, { name: "Me", created_at: payload.created_at, text: newMessageText }]);
  }

  if (!session) {
    return <Login />
  }

  return (
      <div className="flex">
        <SideBar />
        <ContentContainer messages={messages} />
        <ChannelBar addMessage={addMessage} messages={messages} />
      </div>
  )
}