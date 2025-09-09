"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Star, MapPin, Phone, Mail, Clock, Users, Award, Heart } from "lucide-react"
import Image from "next/image"
import { useState } from "react"

export default function RuchitaMisalWebsite() {
  const [reviewRating, setReviewRating] = useState(0)
  const [contactRating, setContactRating] = useState(0)

  return (
    <div className="min-h-screen bg-[#5A3E2B]">
      {/* Navigation */}
      <nav className="bg-[#5A3E2B] border-b border-[#8B6F47] sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="text-2xl font-bold text-[#FF6600]">Ruchita Misal</div>
            <div className="hidden md:flex space-x-8">
              {["Home", "About Us", "Menu", "Gallery", "Fun Facts", "Reviews", "Awards", "Contact"].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase().replace(" ", "-")}`}
                  className="text-white hover:text-[#FF6600] hover:underline transition-colors"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center">
        <div className="absolute inset-0">
          <Image src="/images/misal-thali.png" alt="Authentic Misal Pav" fill className="object-cover opacity-40" />
        </div>
        <div className="relative z-10 text-center text-white">
          <h1 className="text-6xl md:text-8xl font-bold text-[#FF6600] mb-6 drop-shadow-2xl">Ruchita Misal</h1>
          <p className="text-xl mb-8 text-white font-medium">Authentic Pune Style Misal Pav Since Day One</p>
          <p className="text-xl mb-8 text-white italic font-medium">मिसळपाव हा खाद्य पदार्थ नसून पुणेकरांसाठी❤ प्रेम आहे..!!</p>
          <div className="space-y-4">
            <Button className="bg-[#FF6600] hover:bg-[#E55A00] text-white px-8 py-3 text-lg mr-4">
              We are available on Dunzo with Pickup Option
            </Button>
            <div className="text-white">
              <p className="text-lg">📞 Call us: +91 99216 67095</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about-us" className="py-20 bg-[#5A3E2B]">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-[#FF6600] text-center mb-12 underline">About Us</h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="polaroid-frame">
                <Image
                  src="/images/restaurant-interior-1.png"
                  alt="Restaurant Interior"
                  width={400}
                  height={300}
                  className="w-full h-64 object-cover hover-zoom"
                />
                <div className="polaroid-caption">😊 Clean & Cozy Interior</div>
              </div>
            </div>
            <div className="text-white space-y-4">
              <p className="text-lg leading-relaxed">
                Welcome to Ruchita Misal, where tradition meets taste! We have been serving authentic Pune-style Misal
                Pav since our inception, bringing you the most flavorful and spicy experience that Pune is famous for.
              </p>
              <p className="text-lg leading-relaxed">
                Our secret recipe has been passed down through generations, ensuring every bowl of Misal is prepared
                with love, authentic spices, and the finest ingredients. From our signature spicy usal to the perfectly
                toasted pav, every element is crafted to perfection.
              </p>
              <div className="bg-white/10 p-4 rounded-lg">
                <h3 className="text-xl font-bold text-[#FF6600] mb-2">Two Convenient Locations:</h3>
                <p className="mb-2">
                  🏪 <strong>Main Branch:</strong> Hadapsar - Serving since day one
                </p>
                <p>
                  🏪 <strong>New Branch:</strong> Chitamani Nagar - Now Open!
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-[#5A3E2B] text-center mb-12 underline">Our Menu</h2>
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {[
              { name: "Special Misal Pav", price: "₹80", image: "/images/misal-thali.png" },
              { name: "Buttermilk", price: "₹30", image: "/images/corn-drink.jpeg" },
              { name: "Filter Coffee", price: "₹40", image: "/images/filter-coffee.jpeg" },
            ].map((item, index) => (
              <Card key={index} className="bg-[#F5E6D3] border-[#8B6F47] overflow-hidden shadow-lg">
                <div className="polaroid-frame p-4">
                  <Image
                    src={item.image || "/placeholder.svg"}
                    alt={item.name}
                    width={300}
                    height={200}
                    className="w-full h-48 object-cover hover-zoom"
                  />
                </div>
                <CardContent className="p-4 text-center">
                  <h3 className="text-xl font-bold text-[#5A3E2B] mb-2">{item.name}</h3>
                  <p className="text-[#FF6600] text-2xl font-bold">{item.price}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center">
            <Button className="bg-[#FF6600] hover:bg-[#E55A00] text-white px-8 py-3 text-lg">
              We are available on Dunzo with Pickup Option
            </Button>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-20 bg-[#5A3E2B]">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-[#FF6600] text-center mb-12 underline">Our Gallery</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { src: "/images/happy-customers.png", caption: "😄 Happy Customers" },
              { src: "/images/restaurant-interior-2.png", caption: "🏪 Modern Interior" },
              { src: "/images/restaurant-interior-3.png", caption: "🪑 Comfortable Seating" },
              { src: "/images/buttermilk-2.png", caption: "🥛 Fresh Buttermilk" },
              { src: "/images/misal-thali.png", caption: "🍽️ Complete Thali" },
              { src: "/images/restaurant-interior-1.png", caption: "✨ Clean Ambiance" },
            ].map((item, index) => (
              <div key={index} className="polaroid-frame">
                <Image
                  src={item.src || "/placeholder.svg"}
                  alt={`Gallery Image ${index + 1}`}
                  width={400}
                  height={300}
                  className="w-full h-64 object-cover hover-zoom"
                />
                <div className="polaroid-caption">{item.caption}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fun Facts Section */}
      <section id="fun-facts" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-[#5A3E2B] text-center mb-12 underline">Fun Facts</h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="polaroid-frame">
                <Image
                  src="/happy-smiling-faces-enjoying-misal-pav-in-restaura.jpg"
                  alt="Happy Customers Enjoying Misal"
                  width={400}
                  height={300}
                  className="w-full h-64 object-cover hover-zoom"
                />
                <div className="polaroid-caption stylish-font">😊 😋 😍 Happy Faces</div>
              </div>
            </div>
            <div className="bg-[#F5E6D3] p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-bold text-[#5A3E2B] mb-6">FUNFACT</h3>
              <ul className="space-y-4 text-[#5A3E2B]">
                <li className="flex items-start">
                  <span className="text-[#FF6600] mr-2">•</span>
                  Ruchita Misal serves 1000+ plates per week
                </li>
                <li className="flex items-start">
                  <span className="text-[#FF6600] mr-2">•</span>
                  Misal Pav is Pune's favorite breakfast since 1999
                </li>
                <li className="flex items-start">
                  <span className="text-[#FF6600] mr-2">•</span>
                  Our secret spice blend contains 15+ authentic ingredients
                </li>
                <li className="flex items-start">
                  <span className="text-[#FF6600] mr-2">•</span>
                  We serve fresh buttermilk made daily from pure curd
                </li>
                <li className="flex items-start">
                  <span className="text-[#FF6600] mr-2">•</span>
                  Over 5000+ happy customers served monthly
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="awards" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-[#5A3E2B] text-center mb-12 underline">Awards & Recognition</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center bg-[#F5E6D3] p-8 rounded-lg shadow-lg">
              <Award className="w-16 h-16 text-[#FF6600] mx-auto mb-4" />
              <h3 className="text-xl font-bold text-[#5A3E2B] mb-2">Best Misal in Hadapsar</h3>
              <p className="text-[#5A3E2B]">Awarded by Pune Food Critics 2023</p>
            </div>
            <div className="text-center bg-[#F5E6D3] p-8 rounded-lg shadow-lg">
              <Users className="w-16 h-16 text-[#FF6600] mx-auto mb-4" />
              <h3 className="text-xl font-bold text-[#5A3E2B] mb-2">Customer's Choice</h3>
              <p className="text-[#5A3E2B]">4.8/5 Rating on Google Reviews</p>
            </div>
            <div className="text-center bg-[#F5E6D3] p-8 rounded-lg shadow-lg">
              <Heart className="w-16 h-16 text-[#FF6600] mx-auto mb-4" />
              <h3 className="text-xl font-bold text-[#5A3E2B] mb-2">Community Favorite</h3>
              <p className="text-[#5A3E2B]">Loved by locals since inception</p>
            </div>
          </div>
        </div>
      </section>

      <section id="reviews" className="py-20 bg-[#F8E8E8]">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-[#5A3E2B] text-center mb-12 underline">Customer Reviews</h2>
          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-white p-6 rounded-lg shadow-lg border border-[#8B6F47] space-y-6">
              <h3 className="text-2xl font-bold text-[#5A3E2B] mb-4">Share Your Experience</h3>
              <div className="space-y-4">
                <Input
                  placeholder="Your Name"
                  className="bg-white border-[#8B6F47] text-[#5A3E2B] placeholder-gray-500"
                />
                <Textarea
                  placeholder="Write your review..."
                  className="bg-white border-[#8B6F47] text-[#5A3E2B] placeholder-gray-500"
                />
                <div className="flex items-center space-x-2">
                  <span className="font-medium text-[#5A3E2B]">Rating:</span>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className={`w-6 h-6 cursor-pointer transition-colors ${
                        star <= reviewRating ? "text-[#FF6600] fill-current" : "text-[#FFB6C1]"
                      }`}
                      onClick={() => setReviewRating(star)}
                    />
                  ))}
                </div>
                <Button className="bg-[#FF6600] hover:bg-[#E55A00] text-white">Submit Review</Button>
              </div>
            </div>
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-[#5A3E2B] mb-4">What Our Customers Say</h3>
              <div className="space-y-4">
                {[
                  {
                    name: "Priya S.",
                    review: "Best Misal in Pune! The spice level is perfect and the taste is authentic.",
                    rating: 5,
                  },
                  {
                    name: "Rahul M.",
                    review: "Amazing food quality and great service. Highly recommended!",
                    rating: 5,
                  },
                  {
                    name: "Sneha K.",
                    review: "Love the traditional taste. Reminds me of my childhood!",
                    rating: 4,
                  },
                  {
                    name: "Amit P.",
                    review: "Both branches maintain excellent quality. The new Chitamani Nagar branch is fantastic!",
                    rating: 5,
                  },
                ].map((review, index) => (
                  <div key={index} className="bg-[#F5E6D3] p-4 rounded-lg shadow-md border-2 border-[#8B6F47]">
                    <div className="flex items-center mb-2">
                      <span className="font-bold mr-2 text-[#5A3E2B]">{review.name}</span>
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${i < review.rating ? "text-[#FF6600] fill-current" : "text-gray-400"}`}
                          />
                        ))}
                      </div>
                    </div>
                    <p className="leading-relaxed text-[#5A3E2B]">{review.review}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="location" className="py-20 bg-[#4A3325]">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-[#FF6600] text-center mb-12 underline">Find Us</h2>
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-white mb-4">Our Locations</h3>
              <div className="space-y-6 text-white">
                <div className="bg-white/10 p-4 rounded-lg">
                  <div className="flex items-start space-x-3">
                    <MapPin className="w-6 h-6 text-[#FF6600] mt-1" />
                    <div>
                      <h4 className="font-bold text-[#FF6600]">Hadapsar Branch (Main)</h4>
                      <p className="mb-2">
                        Shop No. 9B, Syed Nagar Road, Near Amar Sweets, Jain Township, Udyog Nagar, Hadapsar, Pune
                        411028
                      </p>
                      <p className="text-sm">📞 +91 99216 67095</p>
                    </div>
                  </div>
                </div>
                <div className="bg-white/10 p-4 rounded-lg">
                  <div className="flex items-start space-x-3">
                    <MapPin className="w-6 h-6 text-[#FF6600] mt-1" />
                    <div>
                      <h4 className="font-bold text-[#FF6600]">Chitamani Nagar Branch</h4>
                      <p className="mb-2">Near Chitamani Nagar, Pune - Now Open!</p>
                      <p className="text-sm">📞 +91 99216 67095</p>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Clock className="w-6 h-6 text-[#FF6600]" />
                  <span>Open: 8:00 AM - 7:00 PM (Daily)</span>
                </div>
              </div>
            </div>
            <div className="rounded-lg overflow-hidden shadow-lg">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3783.5234567890123!2d73.9234567890123!3d18.5234567890123!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTjCsDMxJzI0LjQiTiA3M8KwNTUnMjQuNCJF!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin"
                width="100%"
                height="300"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ruchita Misal Location"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2
            className="text-4xl font-bold text-[#5A3E2B] text-center mb-12 underline"
            style={{ color: "#5A3E2B", backgroundColor: "transparent" }}
          >
            Contact Us
          </h2>
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-[#5A3E2B] mb-4">Get In Touch</h3>
              <div className="space-y-4">
                <Input
                  placeholder="Your Name"
                  className="bg-white border-[#8B6F47] text-[#5A3E2B] placeholder-gray-500 focus:border-[#FF6600]"
                />
                <Input
                  placeholder="Your Email"
                  type="email"
                  className="bg-white border-[#8B6F47] text-[#5A3E2B] placeholder-gray-500 focus:border-[#FF6600]"
                />
                <Textarea
                  placeholder="Your Message..."
                  className="bg-white border-[#8B6F47] text-[#5A3E2B] placeholder-gray-500 focus:border-[#FF6600]"
                />
                <Button className="bg-[#FF6600] hover:bg-[#E55A00] text-white w-full">Send Message</Button>
              </div>
            </div>
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-[#5A3E2B] mb-4">Contact Information</h3>
              <div className="space-y-4 text-[#5A3E2B]">
                <div className="flex items-center space-x-3 bg-[#F5E6D3] p-3 rounded-lg border border-[#8B6F47]">
                  <Phone className="w-6 h-6 text-[#FF6600]" />
                  <span className="font-medium">+91 99216 67095</span>
                </div>
                <div className="flex items-center space-x-3 bg-[#F5E6D3] p-3 rounded-lg border border-[#8B6F47]">
                  <Mail className="w-6 h-6 text-[#FF6600]" />
                  <span>info@ruchitamisal.com</span>
                </div>
                <div className="flex items-start space-x-3 bg-[#F5E6D3] p-3 rounded-lg border border-[#8B6F47]">
                  <MapPin className="w-6 h-6 text-[#FF6600] mt-1" />
                  <span>
                    Shop No. 9B, Syed Nagar Road, Near Amar Sweets, Jain Township, Udyog Nagar, Hadapsar, Pune 411028
                  </span>
                </div>
              </div>
              <div className="mt-8">
                <h4 className="text-xl font-bold text-[#5A3E2B] mb-4">Quick Feedback</h4>
                <div className="flex items-center space-x-2">
                  <span className="font-medium text-[#5A3E2B]">Rate us:</span>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className={`w-6 h-6 cursor-pointer transition-colors ${
                        star <= contactRating ? "text-[#FF6600] fill-current" : "text-[#FFB6C1]"
                      }`}
                      onClick={() => setContactRating(star)}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#3A2818] py-8">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-2xl font-bold text-[#FF6600] mb-4">Ruchita Misal</h3>
              <p className="text-gray-300">Serving authentic Pune-style Misal Pav with love and tradition.</p>
              <p className="text-gray-300 mt-2">📞 +91 99216 67095</p>
            </div>
            <div>
              <h4 className="text-lg font-bold text-white mb-4">Quick Links</h4>
              <div className="space-y-2">
                {["Home", "About Us", "Menu", "Gallery", "Contact"].map((link) => (
                  <a
                    key={link}
                    href={`#${link.toLowerCase().replace(" ", "-")}`}
                    className="block text-gray-300 hover:text-[#FF6600]"
                  >
                    {link}
                  </a>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-lg font-bold text-white mb-4">Both Locations</h4>
              <p className="text-gray-300 text-sm mb-2">🏪 Hadapsar (Main Branch)</p>
              <p className="text-gray-300 text-sm">🏪 Chitamani Nagar (New Branch)</p>
              <p className="text-gray-300 mt-2">Open: 8:00 AM - 7:00 PM (Daily)</p>
              <p className="text-gray-300 mt-2">Stay connected for updates and special offers!</p>
            </div>
          </div>
          <div className="border-t border-[#8B6F47] mt-8 pt-8 text-center">
            <p className="text-gray-300">&copy; 2024 Ruchita Misal. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
