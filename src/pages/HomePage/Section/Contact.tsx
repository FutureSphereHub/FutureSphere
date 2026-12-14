import React, { useState } from 'react'
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from 'react-icons/fa'
import { toast } from 'react-toastify'

export const Contact: React.FC = () => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)
  

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setLoading(true);

  try {
    const formData = new FormData();
    formData.append("name", name);
    formData.append("email", email);
    formData.append("subject", subject);
    formData.append("message", message);

    const response = await fetch(
      "https://script.google.com/macros/s/AKfycbzlv9uvQMIWZYyWX5rDsAezg8H1dxfdP0lu7j-BZTLUXft5LuVoFARcQ-fT1P0n6Ek/exec",
      {
        method: "POST",
        body: formData, 
      }
    );

    const data = await response.json();

    if (data.result === "success") {
      toast.success("Message sent successfully!");
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } else {
      toast.error("Something went wrong");
    }
  } catch (error) {
    toast.error("Unable to send message");
  } finally {
    setLoading(false);
  }
};


  return (
    <section
      className="min-h-[90vh] px-6 lg:px-32 py-12 text-center"
      style={{
        background: 'linear-gradient(180deg, #016B83 0%, #00181D 100%)',
      }}
    >
      {/* Header */}
      <h3 className="text-4xl font-bold text-[#f5f5f5] mb-3">Contact Us</h3>
      <p className="text-[#f5f5f5] text-[18px] max-w-3xl mx-auto mb-10 lg:mb-[4em]">
        Have questions about our programs, services, or spaces? We’d love to hear from you.
      </p>

      {/* Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="border border-[#88CA4E] p-6 rounded-xl"
        >
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full mb-4 p-3 rounded-md bg-white text-[#00181D] text-[18px]"
          />

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full mb-4 p-3 rounded-md bg-white text-[#00181D] text-[18px]"
          />

          <input
            type="text"
            placeholder="Subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="w-full mb-4 p-3 rounded-md bg-white text-[#00181D] text-[18px]"
          />

          <textarea
            placeholder="Message"
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
            className="w-full mb-6 p-3 rounded-md bg-white text-[#00181D] text-[18px]"
          ></textarea>

          <div className="flex justify-start">
            <button
              type="submit"
              disabled={loading}
              className="bg-[#88CA4E] disabled:opacity-50 text-[#294D58] hover:bg-white transition px-10 py-2 rounded-lg text-lg font-bold"
            >
              {loading ? 'Sending...' : 'Send'}
            </button>
          </div>
        </form>

        {/* Contact Details */}
        <div className="space-y-6">

          {/* Address */}
          <div className="border border-[#88CA4E]   shadow-[0px_4px_0px #00000040] p-6 rounded-xl text-center flex justify-center items-center gap-3"> 
            <div className='flex justify-center items-center flex-col'>
            <FaMapMarkerAlt className="text-[#88CA4E] text-2xl mt-1" />
              <p className="text-[24px] font-[500] text-white my-3">Our Address</p>
              <p className="text-white lg:px-22">
                Futuresphere BIHub, 2nd Floor, Matoris Place, Chief G U Ake Road,
                Eliozu, Port Harcourt 500021
              </p>
            </div>
          </div>

         <div className='flex gap-4'>
             {/* Call Us */}
          <div className="border border-[#88CA4E] shadow-[0px_4px_0px #00000040] w-1/2  p-6 rounded-xl lg:h-[250px]  text-center  flex justify-center items-center gap-3"> 
            <div className='flex flex-col gap-4'>
                <FaPhoneAlt className="text-[#88CA4E] text-2xl mt-1 mx-auto" />
              <p className="text-[24px] font-[500] text-white mb-2">Call Us</p>
              <p className="text-white font-[400]">+234 805 514 4776</p>
              <p className="text-white font-[400]">+234 706 717 3164</p>
              {/* <p className="text-white font-[400]">+23485225874</p> */}
            </div>
          </div>

          {/* Email */}
          <div className="border border-[#88CA4E] shadow-[0px_4px_0px #00000040] w-1/2  p-6 rounded-xl lg:h-[250px]  text-center  flex justify-center items-center gap-3"> 
            <div className='flex flex-col gap-4'>
              <FaEnvelope className="text-[#88CA4E] text-2xl mt-1 mx-auto" />
              <p className="text-[24px] font-[500] text-white mb-2">Email</p>
              <p className="text-white  font-[400]">help@future <br />sphere.com</p>
              <p className="text-white font-[400]">support@future  <br />sphere.com</p>
            </div>
          </div>

          
         </div>

        </div>
      </div>
    </section>
  )
}
