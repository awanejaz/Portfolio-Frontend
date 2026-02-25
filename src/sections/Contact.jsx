function Contact() {
  return (
    <section id="contact" className="py-24 bg-gray-950 text-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold">
            Contact <span className="text-orange-500">Me</span>
          </h2>
          <p className="text-gray-400 mt-4 max-w-xl mx-auto">
            Cultivating connections — reach out and connect with me.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left Content */}
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold">
              Let’s Talk
            </h3>

            <p className="text-gray-400 leading-relaxed">
              Have a project in mind or just want to say hello?
              Fill out the form and I’ll get back to you.
            </p>

            <div className="space-y-3 text-gray-300">
              <p>📧 awane934@email.com</p>
              <p>📞 +92 318-5077130</p>
              <p>📍Islamabad-i9/3, Pakistan</p>
            </div>
          </div>

          {/* Form */}
          <form className="bg-gray-900 rounded-2xl p-8 space-y-6">

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 focus:outline-none focus:border-orange-500"
              />
              <input
                type="email"
                placeholder="Your Email"
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 focus:outline-none focus:border-orange-500"
              />
            </div>

            <input
              type="text"
              placeholder="Subject"
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 focus:outline-none focus:border-orange-500"
            />

            <textarea
              rows="5"
              placeholder="Your Message"
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 focus:outline-none focus:border-orange-500 resize-none"
            />

            <button
              type="submit"
              className="w-full bg-orange-500 hover:bg-orange-600 transition py-3 rounded-lg font-medium"
            >
              Send Message
            </button>
          </form>

        </div>
      </div>
    </section>
  );
}

export default Contact;