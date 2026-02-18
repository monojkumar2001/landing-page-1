'use client';

import Image from 'next/image';
import { useState, useEffect, useRef } from 'react';

export default function Home() {
  const [selectedProducts, setSelectedProducts] = useState({});
  const [currentSlide, setCurrentSlide] = useState(0);
  const [sliderIndex, setSliderIndex] = useState(0);
  const sliderIntervalRef = useRef(null);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    size: '',
    country: 'Bangladesh',
    deliveryArea: 'inside',
  });

  const products = [
    { id: 1, name: 'Pure White Trouse', label: 'White', price: 390, image: '/images/hero.png' },
    { id: 2, name: 'Pure Black Trouse', label: 'Black', price: 390, image: '/images/hero.png' },
    { id: 3, name: 'Deep Brown Trouse', label: 'Deep Brown', price: 390, image: '/images/hero.png' },
    { id: 4, name: 'Deep Olive Trouse', label: 'Deep Olive', price: 390, image: '/images/hero.png' },
    { id: 5, name: 'Deep Ash Trouse', label: 'Deep Ash', price: 390, image: '/images/hero.png' },
    { id: 6, name: 'Light Brown Trouse', label: 'Light Brown', price: 390, image: '/images/hero.png' },
    { id: 7, name: 'Navy Blue Trouse', label: 'Navy Blue', price: 390, image: '/images/hero.png' },
    { id: 8, name: 'Chocolate Color Trouse', label: 'Chocolate', price: 390, image: '/images/hero.png' },
    { id: 9, name: 'jeans colour', label: 'Jeans', price: 390, image: '/images/hero.png' },
  ];

  const updateQuantity = (productId, change) => {
    setSelectedProducts(prev => {
      const current = prev[productId] || 1;
      const newQuantity = Math.max(1, current + change);
      return { ...prev, [productId]: newQuantity };
    });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', { formData, selectedProducts });
  };

  const calculateTotal = () => {
    let subtotal = 0;
    Object.keys(selectedProducts).forEach(productId => {
      const product = products.find(p => p.id === parseInt(productId));
      if (product) {
        subtotal += product.price * selectedProducts[productId];
      }
    });
    const shipping = formData.deliveryArea === 'inside' ? 70 : 130;
    return { subtotal, shipping, total: subtotal + shipping };
  };

  // Initialize all products with default quantity of 1 on mount
  useEffect(() => {
    const initialProducts = {};
    products.forEach(product => {
      initialProducts[product.id] = 1;
    });
    setSelectedProducts(initialProducts);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const totals = calculateTotal();

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % products.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + products.length) % products.length);
  };

  // Auto-slide functionality for product slider
  useEffect(() => {
    const maxSlides = Math.max(0, products.length - 3);
    sliderIntervalRef.current = setInterval(() => {
      setSliderIndex((prev) => {
        if (prev >= maxSlides) {
          return 0;
        }
        return prev + 1;
      });
    }, 3000); // Auto-slide every 3 seconds

    return () => {
      if (sliderIntervalRef.current) {
        clearInterval(sliderIntervalRef.current);
      }
    };
  }, [products.length]);

  return (
    <div className="min-h-screen bg-white">
      {/* Header Section */}
      <header className="text-center py-8 bg-[#faf6ed]">
    <div className='max-w-4xl mx-auto px-4'>
       
    <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 px-4">
         <span  className='text-red-500'> ১০০% কটন প্রিমিয়াম ট্রাউজা</span>👖<span>আরাম ও ফ্যাশন হবে এবার একসাথে😎</span>
        </h2>
    </div>

        {/* Product Display Section */}
        <div className="max-w-6xl mx-auto px-4 mb-8">
       <div className='flex justify-center'>  <Image src="/images/hero.png" alt="Product Display" width={870} height={590} /></div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col items-center gap-4 mb-8">
          <a 
            href="#order-form" 
            className="inline-block bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-lg font-bold text-lg transition shadow-lg"
          >
            এখনই অর্ডার করুন
          </a>
          <a 
            href="tel:01841829544" 
            className="inline-block bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-lg font-bold text-lg transition shadow-lg"
          >
            ফোন : 01841829544
          </a>
        </div>

    
      </header>

  

      {/* Video Section with Dark Blue Background */}
      <section className="relative bg-[#192b4a] py-12 md:py-24 ">
       
        <div className="max-w-4xl mx-auto px-4 pt-8">
          {/* Header Text */}
          <h2 className="text-xl md:text-2xl font-bold text-center mb-8 text-white">
           <span className='underline'>অগ্রিম পেমেন্ট ছাড়াই </span> সম্পূর্ণ প্রোডাক্ট হাতে পেয়ে  <span className='underline'>কোয়ালিটি দেখে পেমেন্ট করুন!🥰</span>
          </h2>

          {/* YouTube Video Player */}
          <div className="relative mb-8 rounded-lg overflow-hidden shadow-2xl">
            <div className="relative w-full aspect-video bg-black rounded-lg">
              {/* Video Thumbnail/Embed */}
              <iframe
                className="w-full h-full rounded-lg"
                src="https://www.youtube.com/embed/dQw4w9WgXcQ"
                title="Premium Quality Trousers"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
              
              {/* Overlay Text - Top Left */}
              <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-sm text-white px-3 py-2 rounded-lg text-sm font-semibold">
                প্রিমিয়াম কোয়ালিটি সম্পন্ন ট্রাউজার
              </div>
              
              {/* Share Icon - Top Right */}
              <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-sm text-white p-2 rounded-lg cursor-pointer hover:bg-black/80 transition">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                </svg>
              </div>
              
              {/* Watch on YouTube - Bottom Left */}
              <div className="absolute bottom-4 left-4 flex items-center gap-2 text-white text-sm">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
                <span>Watch on YouTube</span>
              </div>
            </div>
          </div>

          {/* Qualitative Assurance Box */}
          <div className=" border-2 border-dashed border-cyan-400 rounded-lg p-6 mb-8">
            <p className="text-white text-base md:text-lg text-center">
              🧑‍💼<span className='text-[#ffff00]'>কোয়ালিটির দিক দিয়ে আমরা আপোষহীন</span>, এই দিক দিয়ে আলহামদুলিল্লাহ আমরা সর্বোচ্চ কোয়ালিটি মেইনটেইন করি।
            </p>
          </div>

          {/* CTA Button */}
          <div className="text-center">
            <a 
              href="#order-form" 
              className="inline-block bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-lg font-bold text-lg transition shadow-lg"
            >
              এখনই অর্ডার করুন
            </a>
          </div>
        </div>
      </section>

      {/* Product Slider Section */}
      <section className="bg-[#faf6ed] py-12 md:py-24 mb-12">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl max-w-4xl mx-auto leading-10 font-bold text-center mb-8 text-gray-900">
            সঠিক কালার বাছাই করতে আমাদের <span className='text-[#ff6600]'>ট্রাউজার গুলোর ইমেজ স্লাইড করে দেখুন!</span>
          </h2>

          {/* Auto-Sliding Product Carousel */}
          <div className="relative overflow-hidden mb-8">
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${sliderIndex * (100 / 3)}%)` }}
            >
              {products.map((product) => (
                <div 
                  key={product.id} 
                  className="min-w-[33.333%] px-3 flex-shrink-0"
                >
                  <div className="bg-white p-4   rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition">
                   
                    
                    {/* Product Image */}
                    <div className="relative w-full  px-4">
                      <Image
                        src={product.image}
                        alt={product.name}
                          width={400}
                          height={400}
                        className="object-contain"
                      />
                    </div>
                    
                    {/* Product Info */}
                    <div className="p-4">
                      <p className="text-sm font-semibold text-gray-900 mb-1">{product.name}</p>
                      <p className="text-lg font-bold text-green-600">{product.price}.00৳</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Navigation Dots */}
            <div className="flex justify-center gap-2 mt-6">
              {Array.from({ length: Math.ceil(products.length / 3) }).map((_, index) => (
                <button
                  key={index}
                  onClick={() => setSliderIndex(index)}
                  className={`w-3 h-3 rounded-full transition ${
                    Math.floor(sliderIndex / 1) === index ? 'bg-gray-900' : 'bg-gray-300'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>

          {/* CTA Button */}
          <div className="text-center">
            <a 
              href="#order-form" 
              className="inline-block bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-lg font-bold text-lg transition shadow-lg"
            >
              এখনই অর্ডার করুন
            </a>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="bg-gray-50 py-12 mb-12">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-8 text-gray-900">
            কেন আমাদের ট্রাউজার সবার পছন্দের শীর্ষে ?
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <p className="text-lg mb-2">🧵</p>
              <p className="text-gray-800">খুবই উন্নত মানের সেলাই ফিনিশিং</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <p className="text-lg mb-2">🎨</p>
              <p className="text-gray-800">শতভাগ কালার গ্যরান্টি</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <p className="text-lg mb-2">🧘🏻</p>
              <p className="text-gray-800">ঢিলেঢালা হওয়ায় উঠতে বসতে অসুবিধা হয়না</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <p className="text-lg mb-2">🩳</p>
              <p className="text-gray-800">সাইড পকেট গূুলো বড় এবং জিপার সহ। মোবাইল মানিব্যাগ রাখতে সমস্যা হবেনা</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <p className="text-lg mb-2">👖</p>
              <p className="text-gray-800">অনেক গুলো কালার থেকে পছন্দ করার সুযোগ</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <p className="text-lg mb-2">🛍️</p>
              <p className="text-gray-800">আমাদের নিজস্ব প্রডাকশন হওয়াই আমরা এতো কমে দিতে পারছি</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md md:col-span-2 lg:col-span-1">
              <p className="text-lg mb-2">🏪</p>
              <p className="text-gray-800">উন্নত সেলাই এবং পরিপূর্ণ QC করেই আপনার হাতে পণ্যটি পৌছায়</p>
            </div>
          </div>
          <div className="text-center">
            <a 
              href="#order-form" 
              className="inline-block bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition"
            >
              এখনই অর্ডার করুন
            </a>
          </div>
        </div>
      </section>

      {/* Customer Reviews Section */}
      <section className="max-w-6xl mx-auto px-4 mb-12">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-8 text-gray-900">
          আমাদের গ্রাহকদের রিভিউ
        </h2>
        <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded-lg mb-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4">
            আলহামদুলিল্লাহ!😍 অসংখ্য গ্রাহক দেড় সন্তুষ্টি নিয়ে সফলভাবে বিক্রি করে যাচ্ছি!
          </h3>
        </div>
        <div className="text-center space-y-4">
          <a 
            href="#order-form" 
            className="inline-block bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition"
          >
            এখনই অর্ডার করুন
          </a>
        </div>
      </section>

      {/* Contact Section */}
      <section className="bg-blue-600 text-white py-8 mb-12">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            যে কোন প্রয়োজনে যোগাযোগ করুন
          </h2>
          <h3 className="text-xl md:text-2xl font-semibold mb-4">
            01841829544
          </h3>
          <div className="flex justify-center gap-4 mt-6">
            <a 
              href="tel:01841829544" 
              className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
            >
              Phone
            </a>
            <a 
              href="https://wa.link/griihr" 
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-600 transition"
            >
              Whatsapp
            </a>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="max-w-4xl mx-auto px-4 mb-12">
        <div className="bg-red-50 border-2 border-red-300 rounded-lg p-6 mb-6">
          <p className="text-xl md:text-2xl text-center mb-2">
            <span className="line-through text-gray-500">❌রেগুলার মূল্য ৪৫০ টাকা❌</span>
            <span className="ml-2">📢 চলমান স্পেশাল অফার মূল্য ৩৯০ টাকা😍</span>
          </p>
          <div className="text-center space-y-2 mt-4">
            <p className="text-lg font-semibold text-gray-900">
              💥Trouser Price👇
            </p>
            <p className="text-lg text-gray-800">
              ✨ সাইজ (L,XL,XXL) – ৩৯০৳
            </p>
            <p className="text-lg text-gray-800">
              ✨ সাইজ (4XL) – ৪৫০৳
            </p>
          </div>
        </div>
      </section>

      {/* Order Form Section */}
      <section id="order-form" className="max-w-6xl mx-auto px-4 mb-12">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-8 text-gray-900">
          অর্ডার করতে আপনার পণ্য বাছাই করে নিচের ফর্ম পূরণ করুন
        </h2>
        
        {/* Product Selection */}
        <div className="mb-8">
          <h3 className="text-xl font-bold mb-4 text-gray-900">👇বাছাই করুন👇</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {products.map((product) => {
              const quantity = selectedProducts[product.id] || 1;
              return (
                <div key={product.id} className="border border-gray-200 rounded-lg p-4 bg-white">
                  <div className="relative w-full aspect-square mb-3">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover rounded"
                    />
                  </div>
                  <p className="font-semibold text-gray-900 mb-2">{product.name}{quantity}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => updateQuantity(product.id, -1)}
                        className="w-8 h-8 bg-gray-200 rounded flex items-center justify-center hover:bg-gray-300 text-lg"
                        disabled={quantity === 1}
                      >
                        −
                      </button>
                      <span className="w-8 text-center font-semibold">{quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(product.id, 1)}
                        className="w-8 h-8 bg-gray-200 rounded flex items-center justify-center hover:bg-gray-300 text-lg"
                      >
                        +
                      </button>
                    </div>
                    <p className="font-bold text-green-600">{product.price}.00৳</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Order Form */}
        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-lg p-6 md:p-8">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Left Column - Billing & Shipping */}
            <div>
              <h3 className="text-xl font-bold mb-6 text-gray-900">Billing & Shipping</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    আপনার নাম *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    আপনার ফোন নাম্বার *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    আপনার সম্পূর্ণ ঠিকানা *
                  </label>
                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    required
                    rows={3}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    আপনার সাইজ *
                  </label>
                  <div className="flex gap-4">
                    {['L', 'XL', 'XXL', '4XL'].map((size) => (
                      <label key={size} className="flex items-center">
                        <input
                          type="radio"
                          name="size"
                          value={size}
                          checked={formData.size === size}
                          onChange={handleInputChange}
                          required
                          className="mr-2"
                        />
                        <span className="text-gray-700">{size}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    আপনার দেশ *
                  </label>
                  <select
                    name="country"
                    value={formData.country}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                  >
                    <option value="Bangladesh">Bangladesh</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Shipping
                  </label>
                  <div className="space-y-2">
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="deliveryArea"
                        value="inside"
                        checked={formData.deliveryArea === 'inside'}
                        onChange={handleInputChange}
                        className="mr-2"
                      />
                      <span className="text-gray-700">ঢাকার ভিতরে: 70.00৳</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="deliveryArea"
                        value="outside"
                        checked={formData.deliveryArea === 'outside'}
                        onChange={handleInputChange}
                        className="mr-2"
                      />
                      <span className="text-gray-700">ঢাকার বাহিরে: 130.00৳</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Order Summary */}
            <div>
              <h3 className="text-xl font-bold mb-6 text-gray-900">আপনার অর্ডার বিবরণ</h3>

              <div className="border border-gray-200 rounded-md p-4 mb-6">
                <table className="w-full mb-4">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-2 text-sm font-semibold text-gray-900">Product</th>
                      <th className="text-right py-2 text-sm font-semibold text-gray-900">Subtotal</th>
                    </tr>
                  </thead>
                  <tbody>
                    {Object.keys(selectedProducts).length > 0 ? (
                      Object.keys(selectedProducts).map((productId) => {
                        const product = products.find(p => p.id === parseInt(productId));
                        if (!product) return null;
                        return (
                          <tr key={productId} className="border-b border-gray-200">
                            <td className="py-3 text-gray-900">
                              <strong>{product.name}</strong> × {selectedProducts[productId]}
                            </td>
                            <td className="py-3 text-right text-gray-900">
                              {(product.price * selectedProducts[productId]).toFixed(2)}৳
                            </td>
                          </tr>
                        );
                      })
                    ) : (
                      <tr>
                        <td colSpan="2" className="py-4 text-center text-gray-500">
                          কোন পণ্য নির্বাচন করা হয়নি
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
                <div className="space-y-2 pt-4 border-t border-gray-200">
                  <div className="flex justify-between text-gray-700">
                    <span>Subtotal</span>
                    <span>{totals.subtotal.toFixed(2)}৳</span>
                  </div>
                  <div className="flex justify-between text-gray-700">
                    <span>Shipment 1</span>
                    <span>ঢাকার ভিতরে: 70.00৳ ঢাকার বাহিরে: 130.00৳</span>
                  </div>
                  <div className="flex justify-between text-xl font-bold text-gray-900 pt-2 border-t border-gray-200">
                    <span>Total</span>
                    <span><strong>{totals.total.toFixed(2)}৳</strong></span>
                  </div>
                </div>
              </div>
              
              <div className="bg-gray-50 p-4 rounded-md mb-6">
                <p className="font-semibold text-gray-900 mb-2">* ক্যাশ অন ডেলিভারি</p>
                <p className="text-sm text-gray-600">
                  অর্ডার প্লেস করার পর আমাদের একজন প্রতিনিধি আপনার সাথে যোগাযোগ করে অর্ডার কনফার্ম করবে
                </p>
              </div>
              
              <button
                type="submit"
                className="w-full bg-green-600 text-white py-4 rounded-md font-bold text-lg hover:bg-green-700 transition"
              >
                অর্ডার করুন {totals.total.toFixed(2)}৳
              </button>
            </div>
          </div>
        </form>
      </section>

      {/* Return/Exchange Policy Section */}
      <section className="max-w-4xl mx-auto px-4 mb-12">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-8 text-gray-900">
          রয়েল নোবেল রিটার্ন / এক্সচেঞ্জ পলিসি
        </h2>
        <div className="space-y-4">
          <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded-lg">
            <p className="text-lg font-semibold text-gray-900 mb-2">
              ✅100% মানি ব্যাক গ্যারান্টি, যদি প্রোডাক্ট ইনটেক থাকে, ব্যবহার করা না হয়
            </p>
          </div>
          <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded-lg">
            <p className="text-lg font-semibold text-gray-900 mb-2">
              ✅ পেমেন্ট দিয়ে প্রোডাক্ট রিসিভ করার পরও কোন কারনে যদি মনে হয় রিটার্ন করবেন তবে আমরা প্রোডাক্ট রিটার্ন নিয়ে টাকা ফেরত দিয়ে দিব
            </p>
          </div>
          <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded-lg">
            <p className="text-lg font-semibold text-gray-900 mb-2">
              ✅ আমাদের ভুলের জন্য এক্সচেঞ্জ করতে হলে ডেলিভারি চার্জ লাগবে না
            </p>
          </div>
        </div>
        <div className="text-center mt-8">
          <a 
            href="#order-form" 
            className="inline-block bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition"
          >
            এখনই অর্ডার করুন
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-6">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="mb-4">All Right Reserved © 2025 | Royel Nobel</p>
          <div className="flex justify-center gap-4">
            <a 
              href="tel:01841829544" 
              className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </a>
            <a 
              href="https://wa.link/griihr" 
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center hover:bg-green-600 transition"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
              </svg>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
