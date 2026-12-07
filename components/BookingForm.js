import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { SERVICE_OPTIONS } from "../lib/site";

const FORMSPREE_URL = "https://formspree.io/f/mzbnwvav";

const emptyForm = { name: "", email: "", phone: "", service: "", message: "" };

const inputClass =
    "w-full p-4 bg-background border-none focus:ring-1 focus:ring-accent rounded-sm text-base sm:text-sm transition-all text-secondary";
const labelClass = "block text-xs uppercase tracking-widest text-primary font-semibold mb-2";

/**
 * requestType: label sent with the submission so you can tell enquiries apart
 * (e.g. "Free Discovery Call" or "Treatment Booking").
 */
export default function BookingForm({ requestType, submitLabel, messagePlaceholder, idPrefix }) {
    const [formData, setFormData] = useState(emptyForm);
    const [formMessage, setFormMessage] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setFormMessage("");

        try {
            const response = await fetch(FORMSPREE_URL, {
                method: "POST",
                body: JSON.stringify({ requestType, ...formData, _subject: `New ${requestType} request` }),
                headers: { "Content-Type": "application/json", Accept: "application/json" },
            });

            if (response.ok) {
                setFormMessage("Thank you for getting in touch! We will be in contact with you shortly.");
                setFormData(emptyForm);
                if (typeof window !== "undefined" && window.fbq) {
                    window.fbq("track", requestType === "Free Discovery Call" ? "Lead" : "Contact");
                }
            } else {
                setFormMessage("Oops! There was a problem submitting your form. Please try again.");
            }
        } catch (error) {
            setFormMessage("Oops! There was a problem submitting your form. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    const id = (field) => `${idPrefix}-${field}`;

    return (
        <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
                <label htmlFor={id("name")} className={labelClass}>Full Name *</label>
                <input type="text" id={id("name")} name="name" value={formData.name} onChange={handleChange} required className={inputClass} placeholder="Enter your full name" />
            </div>

            <div>
                <label htmlFor={id("email")} className={labelClass}>Email Address *</label>
                <input type="email" id={id("email")} name="email" value={formData.email} onChange={handleChange} required className={inputClass} placeholder="Enter your email address" />
            </div>

            <div>
                <label htmlFor={id("phone")} className={labelClass}>Phone Number *</label>
                <input type="tel" id={id("phone")} name="phone" value={formData.phone} onChange={handleChange} required className={inputClass} placeholder="Enter your phone number" />
            </div>

            <div>
                <label htmlFor={id("service")} className={labelClass}>Service of Interest *</label>
                <select
                    id={id("service")}
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                    className={`${inputClass} appearance-none cursor-pointer`}
                >
                    <option value="">Select a service</option>
                    {SERVICE_OPTIONS.map((option) => (
                        <option key={option} value={option}>{option}</option>
                    ))}
                </select>
            </div>

            <div>
                <label htmlFor={id("message")} className={labelClass}>Additional Information</label>
                <textarea
                    id={id("message")}
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="4"
                    className={`${inputClass} resize-none`}
                    placeholder={messagePlaceholder}
                ></textarea>
            </div>

            <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-accent hover:bg-accentHover text-white px-8 py-4 uppercase tracking-widest text-sm font-semibold rounded-sm shadow-sm transition-colors duration-300 disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center gap-3"
            >
                {isSubmitting ? (
                    <>
                        <span className="material-icons animate-spin text-sm">refresh</span>
                        Sending
                    </>
                ) : (
                    <>
                        <span className="material-icons text-sm">send</span>
                        {submitLabel}
                    </>
                )}
            </button>

            {formMessage && (
                <motion.div
                    className={`p-4 rounded-sm text-center text-sm font-medium ${
                        formMessage.includes("Thank you")
                            ? "bg-green-50 text-green-800 border border-green-200"
                            : "bg-red-50 text-red-800 border border-red-200"
                    }`}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    {formMessage}
                </motion.div>
            )}

            <p className="text-xs text-gray-500 font-light leading-relaxed text-center pt-2">
                By submitting this form, you agree to our{" "}
                <Link href="/faqs" className="text-accent hover:underline font-medium">booking policy</Link>.
            </p>
        </form>
    );
}
