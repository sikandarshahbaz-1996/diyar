'use client'

import Image from 'next/image'
import { useState } from 'react'
import { Heart, Users, BookOpen, MapPin, Phone, Mail, GraduationCap, Stethoscope, Hammer, Copy, Check, Menu, X } from 'lucide-react'

export default function Home() {
  const [copiedField, setCopiedField] = useState<string | null>(null)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const copyToClipboard = async (text: string, fieldName: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedField(fieldName)
      setTimeout(() => setCopiedField(null), 2000)
    } catch (err) {
      console.error('Failed to copy text: ', err)
    }
  }

  const CopyButton = ({ text, fieldName }: { text: string; fieldName: string }) => (
    <button
      onClick={() => copyToClipboard(text, fieldName)}
      className="ml-2 p-1 hover:bg-white hover:bg-opacity-20 rounded transition-colors"
      title="Copy to clipboard"
    >
      {copiedField === fieldName ? (
        <Check className="w-4 h-4 text-green-300" />
      ) : (
        <Copy className="w-4 h-4 text-primary-100 hover:text-white" />
      )}
    </button>
  )
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="container-max section-padding py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-primary-600 rounded-full flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Diyar-e-Sakoon</h1>
                <p className="text-sm text-gray-600">Education & Hope</p>
              </div>
            </div>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-6">
              <a href="#about" className="text-gray-700 hover:text-primary-600 transition-colors">About</a>
              <a href="#purpose" className="text-gray-700 hover:text-primary-600 transition-colors">Purpose</a>
              <a href="#gallery" className="text-gray-700 hover:text-primary-600 transition-colors">Gallery</a>
              <a href="#contact" className="text-gray-700 hover:text-primary-600 transition-colors">Contact</a>
              <a href="#donate" className="btn-primary">Donate</a>
            </nav>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 rounded-lg text-gray-700 hover:text-primary-600 hover:bg-gray-100 transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Overlay */}
        {isMobileMenuOpen && (
          <div className="md:hidden fixed inset-0 top-[80px] bg-black bg-opacity-50 z-40" onClick={() => setIsMobileMenuOpen(false)} />
        )}

        {/* Mobile Navigation Menu */}
        <div className={`md:hidden fixed top-[80px] right-0 h-full w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out z-50 ${
          isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}>
          <nav className="flex flex-col p-6 space-y-6">
            <a 
              href="#about" 
              className="text-gray-700 hover:text-primary-600 transition-colors text-lg"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              About
            </a>
            <a 
              href="#purpose" 
              className="text-gray-700 hover:text-primary-600 transition-colors text-lg"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Purpose
            </a>
            <a 
              href="#gallery" 
              className="text-gray-700 hover:text-primary-600 transition-colors text-lg"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Gallery
            </a>
            <a 
              href="#contact" 
              className="text-gray-700 hover:text-primary-600 transition-colors text-lg"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Contact
            </a>
            <a 
              href="#donate" 
              className="btn-primary text-center"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Donate
            </a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-50 to-primary-100 py-20">
        <div className="container-max section-padding">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Bringing Hope Through
                <span className="text-primary-600 block">Education</span>
              </h1>
              <p className="text-xl text-gray-700 mb-8">
                Providing free formal education, Quran education, vocational training, and healthcare 
                to street children and underprivileged communities in Pakistan since 2019.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="#purpose" className="btn-primary">Learn More</a>
                <a href="#donate" className="btn-secondary">Support Us</a>
              </div>
              <div className="mt-8 flex items-center space-x-6 text-sm text-gray-600">
                <div className="flex items-center space-x-2">
                  <MapPin className="w-4 h-4" />
                  <span>Fortabbas, Pakistan</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Users className="w-4 h-4" />
                  <span>2019 - Present</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-white p-4 rounded-2xl shadow-xl">
                <Image
                  src="/images/hero-students.jpeg"
                  alt="Students at Diyar-e-Sakoon"
                  width={600}
                  height={400}
                  className="rounded-lg w-full h-auto"
                  priority
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-primary-600 text-white p-4 rounded-lg shadow-lg">
                <div className="text-2xl font-bold">5+</div>
                <div className="text-sm">Years Serving</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="container-max section-padding">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                About Diyar-e-Sakoon
              </h2>
              <p className="text-lg text-gray-700 mb-6">
                Diyar-e-Sakoon is a personal-funded initiative dedicated to transforming lives through education 
                and healthcare. Located in Kisaan Colony, Tehsil Fortabbas, district Bahawalnagar, we serve the 
                most vulnerable members of our community.
              </p>
              <p className="text-lg text-gray-700 mb-8">
                Our mission is built on compassion and commitment, operating without any political, governmental, 
                or fame-related purposes. Every contribution from our members helps us continue this noble cause.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Heart className="w-5 h-5 text-primary-600" />
                  <span className="text-gray-700">Community-driven initiative</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Users className="w-5 h-5 text-primary-600" />
                  <span className="text-gray-700">Serving underprivileged children</span>
                </div>
                <div className="flex items-center space-x-3">
                  <BookOpen className="w-5 h-5 text-primary-600" />
                  <span className="text-gray-700">Comprehensive education programs</span>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Image
                src="/images/classroom-scene.jpeg"
                alt="School classroom scene"
                width={300}
                height={300}
                className="rounded-lg w-full h-auto md:h-auto h-48 object-cover"
              />
              <Image
                src="/images/students-learning.jpeg"
                alt="Students learning and reading"
                width={300}
                height={300}
                className="rounded-lg w-full h-auto md:h-auto h-48 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Purpose Section */}
      <section id="purpose" className="py-20 bg-gray-50">
        <div className="container-max section-padding">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Our Purpose</h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              We believe every child deserves access to quality education and healthcare, 
              regardless of their economic background.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
                <GraduationCap className="w-6 h-6 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Formal Education</h3>
              <p className="text-gray-700">
                Providing comprehensive primary and secondary education to children who cannot afford school fees.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
                <BookOpen className="w-6 h-6 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Quran Education</h3>
              <p className="text-gray-700">
                Teaching Islamic values and Quranic studies to nurture spiritual development alongside academic growth.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
                <Hammer className="w-6 h-6 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Vocational Training</h3>
              <p className="text-gray-700">
                Equipping youth with practical skills and trades to help them become self-sufficient and productive.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
                <Stethoscope className="w-6 h-6 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Free Healthcare</h3>
              <p className="text-gray-700">
                Providing essential medical care and health services to ensure the wellbeing of our community.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-20 bg-white">
        <div className="container-max section-padding">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Our Impact in Pictures</h2>
            <p className="text-xl text-gray-700">
              See the joy and hope we bring to children's lives every day
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="relative group overflow-hidden rounded-xl">
              <Image
                src="/images/students-with-supplies.jpeg"
                alt="Students celebrating with educational supplies"
                width={400}
                height={300}
                className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-opacity duration-300"></div>
            </div>
            
            <div className="relative group overflow-hidden rounded-xl">
              <Image
                src="/images/family-group.jpeg"
                alt="School family and community gathering"
                width={400}
                height={300}
                className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-opacity duration-300"></div>
            </div>
            
            <div className="relative group overflow-hidden rounded-xl">
              <Image
                src="/images/reading-books.jpeg"
                alt="Children reading and studying with books"
                width={400}
                height={300}
                className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-opacity duration-300"></div>
            </div>
            
            <div className="relative group overflow-hidden rounded-xl">
              <Image
                src="/images/assembly-group.jpeg"
                alt="School assembly and group activities"
                width={400}
                height={300}
                className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-opacity duration-300"></div>
            </div>
            
            <div className="relative group overflow-hidden rounded-xl">
              <Image
                src="/images/group-photo.jpeg"
                alt="Group photo of students and staff"
                width={400}
                height={300}
                className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-opacity duration-300"></div>
            </div>
            
            <div className="relative group overflow-hidden rounded-xl">
              <Image
                src="/images/community-gathering.jpeg"
                alt="Community gathering and educational activities"
                width={400}
                height={300}
                className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-opacity duration-300"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="py-20 bg-gray-50">
        <div className="container-max section-padding">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Leadership</h2>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <div className="bg-white p-8 rounded-xl shadow-sm">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Doctor Muhammad Sufyan Shabbir</h3>
              <p className="text-primary-600 font-medium mb-4">Director & Founder</p>
              <p className="text-gray-700 mb-6">
                Leading our mission with dedication and compassion, Dr. Sufyan has been the driving force 
                behind Diyar-e-Sakoon since its inception in 2019. His commitment to serving underprivileged 
                communities continues to inspire positive change in countless lives.
              </p>
              <div className="flex items-center space-x-4 text-sm text-gray-600">
                <div className="flex items-center space-x-2">
                  <Users className="w-4 h-4" />
                  <span>Community Leader</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Heart className="w-4 h-4" />
                  <span>5+ Years Service</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <Image
                src="/images/field-visit.jpeg"
                alt="Dr. Sufyan during a community field visit"
                width={500}
                height={400}
                className="rounded-xl w-full h-auto shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Donation Section */}
      <section id="donate" className="py-20 bg-primary-600 text-white">
        <div className="container-max section-padding">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Support Our Cause</h2>
            <p className="text-xl text-primary-100 max-w-3xl mx-auto">
              Your donation can change a child's life forever. Help us continue providing education and healthcare 
              to those who need it most.
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12">
            <div className="bg-white bg-opacity-10 p-8 rounded-xl">
              <h3 className="text-2xl font-bold mb-6">International Donations</h3>
              <div className="space-y-4 text-primary-100">
                <div className="flex items-center justify-between">
                  <span><span className="font-medium">Account Name:</span> M Suffyan</span>
                  <CopyButton text="M Suffyan" fieldName="intl-account-name" />
                </div>
                <div className="flex items-center justify-between">
                  <span><span className="font-medium">IBAN:</span> PK40HABB0014247900609503</span>
                  <CopyButton text="PK40HABB0014247900609503" fieldName="intl-iban" />
                </div>
                <div className="flex items-center justify-between">
                  <span><span className="font-medium">Bank:</span> Habib Bank Limited</span>
                  <CopyButton text="Habib Bank Limited" fieldName="intl-bank" />
                </div>
                <div className="flex items-center justify-between">
                  <span><span className="font-medium">Email:</span> 5saggitarius4@gmail.com</span>
                  <CopyButton text="5saggitarius4@gmail.com" fieldName="intl-email" />
                </div>
                <div className="flex items-center justify-between">
                  <span><span className="font-medium">Contact:</span> +923335494394</span>
                  <CopyButton text="+923335494394" fieldName="intl-contact" />
                </div>
              </div>
            </div>
            
            <div className="bg-white bg-opacity-10 p-8 rounded-xl">
              <h3 className="text-2xl font-bold mb-6">Local Donations (Pakistan)</h3>
              <div className="space-y-4 text-primary-100">
                <div className="flex items-center justify-between">
                  <span><span className="font-medium">Account Number:</span> 14247900609503</span>
                  <CopyButton text="14247900609503" fieldName="local-account-number" />
                </div>
                <div className="flex items-center justify-between">
                  <span><span className="font-medium">Account Name:</span> M Suffyan</span>
                  <CopyButton text="M Suffyan" fieldName="local-account-name" />
                </div>
                <div className="flex items-center justify-between">
                  <span><span className="font-medium">Bank:</span> Habib Bank Limited (HBL)</span>
                  <CopyButton text="Habib Bank Limited (HBL)" fieldName="local-bank" />
                </div>
                <div className="flex items-center justify-between">
                  <span><span className="font-medium">Contact:</span> 03335494394</span>
                  <CopyButton text="03335494394" fieldName="local-contact" />
                </div>
                <div className="flex items-center justify-between">
                  <span><span className="font-medium">Address:</span> House no 166 Gulbarg town Fortabbas</span>
                  <CopyButton text="House no 166 Gulbarg town Fortabbas" fieldName="local-address" />
                </div>
              </div>
            </div>
          </div>
          
          <div className="text-center mt-12">
            <p className="text-primary-100 mb-6">
              Every contribution, no matter how small, makes a difference in a child's future.
            </p>
            <div className="flex justify-center space-x-4">
              <Heart className="w-6 h-6 text-red-300" />
              <Heart className="w-6 h-6 text-red-300" />
              <Heart className="w-6 h-6 text-red-300" />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="container-max section-padding">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Get in Touch</h2>
            <p className="text-xl text-gray-700">
              Have questions or want to get involved? We'd love to hear from you.
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Contact Information</h3>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <MapPin className="w-6 h-6 text-primary-600 mt-1" />
                  <div>
                    <h4 className="font-medium text-gray-900">Address</h4>
                    <p className="text-gray-700">
                      Kisaan Colony Tehsil Fortabbas<br />
                      District Bahawalnagar<br />
                      Division Bahawalpur, South Punjab<br />
                      Pakistan
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <Phone className="w-6 h-6 text-primary-600" />
                  <div>
                    <h4 className="font-medium text-gray-900">Phone</h4>
                    <p className="text-gray-700">+923335494394</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <Mail className="w-6 h-6 text-primary-600" />
                  <div>
                    <h4 className="font-medium text-gray-900">Email</h4>
                    <p className="text-gray-700">5saggitarius4@gmail.com</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-gray-50 p-8 rounded-xl">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Join Our Mission</h3>
              <p className="text-gray-700 mb-6">
                Whether you want to volunteer, donate, or simply learn more about our work, 
                we welcome your involvement in changing lives through education.
              </p>
              <div className="space-y-4">
                <a 
                  href="tel:+923335494394" 
                  className="block w-full text-center btn-primary"
                >
                  Call Us
                </a>
                <a 
                  href="mailto:5saggitarius4@gmail.com" 
                  className="block w-full text-center btn-secondary"
                >
                  Send Email
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container-max section-padding">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-primary-600 rounded-full flex items-center justify-center">
                  <GraduationCap className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-xl font-bold">Diyar-e-Sakoon</h3>
              </div>
              <p className="text-gray-400">
                Bringing hope and education to underprivileged children in Pakistan since 2019.
              </p>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <div className="space-y-2">
                <a href="#about" className="block text-gray-400 hover:text-white transition-colors">About</a>
                <a href="#purpose" className="block text-gray-400 hover:text-white transition-colors">Purpose</a>
                <a href="#gallery" className="block text-gray-400 hover:text-white transition-colors">Gallery</a>
                <a href="#donate" className="block text-gray-400 hover:text-white transition-colors">Donate</a>
              </div>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Contact</h4>
              <div className="space-y-2 text-gray-400">
                <p>Fortabbas, Pakistan</p>
                <p>+923335494394</p>
                <p>5saggitarius4@gmail.com</p>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Diyar-e-Sakoon. All rights reserved. | A project dedicated to education and hope.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
