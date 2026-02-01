"use client";

import React from "react";

import { motion } from "framer-motion";
import { Button } from "./Button";
import { Input } from "./Input";
import { Textarea } from "./Textarea";
import { Mail, MapPin, Github, Twitter, Linkedin } from "lucide-react";

export function ContactSection() {
  const [formData, setFormData] = React.useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [isSuccess, setIsSuccess] = React.useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Basic Validation
    if (!formData.name || !formData.email || !formData.message) {
      alert("Please fill in all required fields.");
      setIsSubmitting(false);
      return;
    }

    // Simulate Network Request
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Construct Mailto Link
    const subject = encodeURIComponent(formData.subject || "Portfolio Inquiry");
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );
    window.location.href = `mailto:mdebrahim742148@gmail.com?subject=${subject}&body=${body}`;

    setIsSubmitting(false);
    setIsSuccess(true);
    setFormData({ name: "", email: "", subject: "", message: "" });
    
    // Reset success message after 5 seconds
    setTimeout(() => setIsSuccess(false), 5000);
  };

  return (
    <section id="contact" className="container mx-auto px-4 py-16 md:py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-12 text-center"
      >
        <h2 className="text-3xl font-bold tracking-tight mb-4 text-foreground">Get in Touch</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Have a project in mind or want to discuss the latest tech? I'm always open to new opportunities and interesting conversations.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="space-y-8"
        >
          <div className="flex items-start space-x-4">
            <div className="bg-primary/10 p-3 rounded-lg text-primary">
              <Mail size={24} />
            </div>
            <div>
              <h3 className="font-semibold mb-1 text-foreground">Email Me</h3>
              <p className="text-muted-foreground">mdebrahim742148@gmail.com</p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <div className="bg-primary/10 p-3 rounded-lg text-primary">
              <MapPin size={24} />
            </div>
            <div>
              <h3 className="font-semibold mb-1 text-foreground">Location</h3>
              <p className="text-muted-foreground">Kolkata, West Bengal, India</p>
            </div>
          </div>
          
          <div className="pt-8 border-t border-border">
             <h3 className="font-semibold mb-4 text-foreground">Follow Me</h3>
             <div className="flex space-x-4">
                <a href="https://github.com/themdebrahim98" target="_blank" rel="noopener noreferrer">
                  <Button variant="outline" size="icon" className="rounded-full">
                     <Github size={20} />
                  </Button>
                </a>
                <a href="https://twitter.com/" target="_blank" rel="noopener noreferrer">
                  <Button variant="outline" size="icon" className="rounded-full">
                     <Twitter size={20} />
                  </Button>
                </a>
                <a href="https://linkedin.com/in/themdebrahim98" target="_blank" rel="noopener noreferrer">
                  <Button variant="outline" size="icon" className="rounded-full">
                     <Linkedin size={20} />
                  </Button>
                </a>
             </div>
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-card border border-border rounded-xl p-8 shadow-sm"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                  Name
                </label>
                <Input 
                  type="text" 
                  id="name" 
                  placeholder="John Doe" 
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                  Email
                </label>
                <Input 
                  type="email" 
                  id="email" 
                  placeholder="john@example.com" 
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
            
            <div className="space-y-2">
               <label htmlFor="subject" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                  Subject
                </label>
                <Input 
                  type="text" 
                  id="subject" 
                  placeholder="Project Inquiry" 
                  value={formData.subject}
                  onChange={handleChange}
                />
            </div>

            <div className="space-y-2">
               <label htmlFor="message" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                  Message
                </label>
                <Textarea 
                  id="message" 
                  className="min-h-[120px]"
                  placeholder="Tell me about your project..." 
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
            </div>

            <Button className="w-full" disabled={isSubmitting}>
              {isSubmitting ? "Opening Email Client..." : "Send Message"}
            </Button>
            
            {isSuccess && (
               <p className="text-sm text-green-500 text-center mt-4">
                  Identify email client opened! Please send the email to complete the request.
               </p>
            )}
          </form>
        </motion.div>
      </div>
    </section>
  );
}
