import Image from "next/image";

export default function Page() {
  return (
    <div className="min-h-screen bg-pink-50 text-center">
      {/* ✅ Home Section */}
      <section className="py-20 px-6" id="home">
        <h1 className="text-5xl font-bold text-pink-800 mb-4">Elegant Ladies Bags</h1>
        <p className="text-lg text-gray-700 max-w-2xl mx-auto mb-6">
          Discover our exclusive collection of stylish, durable, and trendy ladies bags.  
          Perfect for casual outings, office, and special occasions.
        </p>
        <Image
          src="/lady.jpeg"
          alt="Ladies Bag"
          width={500}
          height={400}
          className="rounded-lg shadow-lg mx-auto"
        />
      </section>

      {/* ✅ About Section */}
      <section className="py-20 px-6 bg-white" id="about">
        <h2 className="text-4xl font-bold text-pink-700 mb-4">About Us</h2>
        <p className="text-lg text-gray-700 max-w-3xl mx-auto">
          At <span className="font-semibold text-pink-700">Elegant Ladies Bags</span>,  
          we believe every woman deserves a stylish and reliable bag.  
          Our mission is to provide premium-quality handbags that are both fashionable and functional.  
          From casual outings to professional settings, our collection ensures you always carry confidence with elegance.
        </p>
      </section>

      {/* ✅ Contact Section */}
      <section className="py-20 px-6 bg-pink-100" id="contact">
        <h2 className="text-4xl font-bold text-pink-700 mb-4">Contact Us</h2>
        <p className="text-lg text-gray-700 max-w-2xl mx-auto mb-6">
          Have questions or want to know more about our collection?  
          We’d love to hear from you!
        </p>

        <div className="bg-white shadow-lg rounded-lg p-6 max-w-md mx-auto">
          <p className="text-gray-700 mb-2">📍 123 Fashion Street, Karachi, Pakistan</p>
          <p className="text-gray-700 mb-2">📞 +92 300 1234567</p>
          <p className="text-gray-700 mb-4">📧 info@ladiesbags.com</p>

          {/* Contact Form */}
          <form className="flex flex-col space-y-4">
            <input type="text" placeholder="Your Name" className="p-2 border rounded-md" />
            <input type="email" placeholder="Your Email" className="p-2 border rounded-md" />
            <textarea placeholder="Your Message" rows={4} className="p-2 border rounded-md"></textarea>
            <button
              type="submit"
              className="bg-pink-600 text-white py-2 rounded-md hover:bg-pink-700"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
