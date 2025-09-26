import React from 'react'

export const Contact = () => {
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <section className="bg-white border border-gray-300 rounded-lg shadow-md w-full max-w-md p-6 hover:shadow-xl transition-shadow duration-300 mt-12">
        <h2 className="text-2xl font-bold text-center mb-4 text-gray-900">Contact Us</h2>
        <p className="text-center text-gray-500 text-sm mb-6">
          Have a question or feedback? Send us a message!
        </p>
        <form className="space-y-4">
          <div>
            <label htmlFor="email" className="block mb-1 text-sm font-medium text-gray-700">
              Email
            </label>
            <input
              type="email"
              id="email"
              placeholder="name@example.com"
              className="w-full p-2 text-sm text-gray-900 border border-gray-300 rounded hover:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              required
            />
          </div>
          <div>
            <label htmlFor="subject" className="block mb-1 text-sm font-medium text-gray-700">
              Subject
            </label>
            <input
              type="text"
              id="subject"
              placeholder="How can we help you?"
              className="w-full p-2 text-sm text-gray-900 border border-gray-300 rounded hover:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              required
            />
          </div>
          <div>
            <label htmlFor="message" className="block mb-1 text-sm font-medium text-gray-700">
              Message
            </label>
            <textarea
              id="message"
              rows="4"
              placeholder="Your message..."
              className="w-full p-2 text-sm text-gray-900 border border-gray-300 rounded hover:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            ></textarea>
          </div>
          <button
            type="submit"
            className="w-full py-2 text-sm font-medium text-white bg-blue-600 rounded hover:bg-blue-700 transition-colors duration-300"
          >
            Send
          </button>
        </form>
      </section>
    </div>
  )
}
