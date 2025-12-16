"use client";

import { useState } from "react";
import Image from "next/image";

interface FormData {
  name: string;
  phone: string;
  email: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
}

export function SaleBlock() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    phone: "",
    email: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePhone = (phone: string): boolean => {
    const phoneRegex = /^[\d\s\-\+\(\)]+$/;
    return phoneRegex.test(phone) && phone.replace(/\D/g, "").length >= 10;
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!validatePhone(formData.phone)) {
      newErrors.phone = "Please enter a valid phone number";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!validateEmail(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setIsSuccess(false);

    try {
      const response = await fetch("http://localhost:3333/sale/send", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setIsSuccess(true);
        setFormData({ name: "", phone: "", email: "" });
        setTimeout(() => setIsSuccess(false), 3000);
      } else {
        throw new Error("Failed to submit");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      setErrors({ email: "Failed to submit. Please try again." });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="w-full flex justify-center py-8">
      <div
        className="max-w-[1400px] w-full mx-auto px-4 sm:px-6 lg:px-8 bg-green-600 rounded-3xl h-auto md:h-[486px] pt-8 md:py-0 overflow-hidden"
      >
        <div className="flex flex-col h-full">
          <h2 className="text-[48px] sm:text-[56px] md:text-[52px] lg:text-[64px] font-bold text-white mb-8 text-center">
            5% off on the first order
          </h2>

          <div className="flex flex-col md:flex-row items-center md:items-end justify-between md:justify-center gap-8 md:gap-12 flex-1 min-h-0">
            <div className="order-2 md:order-1 shrink-0 w-full md:w-auto md:max-w-[400px] lg:max-w-[748px] mt-auto md:mt-0 -mb-8 md:mb-0">
              <Image
                src="/hands.png"
                alt="Gardening tools"
                width={400}
                height={300}
                className="object-contain w-full block"
              />
            </div>

            <div className="order-1 md:order-2 flex-1 max-w-[516px] w-full self-center md:self-center">
              <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <input
                  type="text"
                  name="name"
                  placeholder="Name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full bg-transparent border border-white rounded-lg px-4 text-white placeholder:text-white font-medium text-[20px] focus:outline-none focus:border-white transition-colors"
                  style={{ maxWidth: "516px", height: "58px" }}
                />
                {errors.name && (
                  <p className="text-red-200 text-sm mt-1">{errors.name}</p>
                )}
              </div>

              <div>
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone number"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full bg-transparent border border-white rounded-lg px-4 text-white placeholder:text-white font-medium text-[20px] focus:outline-none focus:border-white transition-colors"
                  style={{ maxWidth: "516px", height: "58px" }}
                />
                {errors.phone && (
                  <p className="text-red-200 text-sm mt-1">{errors.phone}</p>
                )}
              </div>

              <div>
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full bg-transparent border border-white rounded-lg px-4 text-white placeholder:text-white font-medium text-[20px] focus:outline-none focus:border-white transition-colors"
                  style={{ maxWidth: "516px", height: "58px" }}
                />
                {errors.email && (
                  <p className="text-red-200 text-sm mt-1">{errors.email}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-white text-gray-900 font-semibold text-[20px] rounded-lg hover:bg-gray-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                style={{ maxWidth: "516px", height: "58px" }}
              >
                {isSubmitting ? "Submitting..." : isSuccess ? "Success!" : "Get a discount"}
              </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
