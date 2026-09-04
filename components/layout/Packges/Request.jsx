"use client";

import React, { useState, useMemo } from "react";
import { useTranslations, useLocale } from "next-intl";
import { PostRequestData } from "../../../services/request";
import toast, { Toaster } from "react-hot-toast";

export const Request = ({ servicesData = [] }) => {
  const t = useTranslations("packages");
  const locale = useLocale();
  const [searchTerm, setSearchTerm] = useState("");
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    companyName: "",
    email: "",
    phone: "",
    contactMethod: "",
    preferredTime: "",
    serviceSlug: "",
    note: "",
  });

  // Combine legal and consulting services
  const allServices = useMemo(() => {
    const combined = [];
    if (servicesData?.legal?.services) {
      combined.push(...servicesData.legal.services.map(s => ({
        ...s,
        category: "legal",
        uniqueId: `legal-${s.id}`
      })));
    }
    if (servicesData?.consulting?.services) {
      const consultingServices = servicesData.consulting.services.flatMap(item =>
        Array.isArray(item.services) ? item.services : [item]
      );
      combined.push(...consultingServices.map(s => ({
        ...s,
        category: "consulting",
        uniqueId: `consulting-${s.id}`
      })));
    }
    return combined;
  }, [servicesData]);

  // Filter services based on search term
  const filteredServices = useMemo(() => {
    if (!searchTerm) return allServices;
    return allServices.filter(service =>
      service.titleAr?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      service.titleEn?.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm, allServices]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleServiceSelect = (service) => {
    setSelectedService(service);
    setFormData(prev => ({
      ...prev,
      serviceSlug: service.slug
    }));
    setIsSearchOpen(false);
    setSearchTerm("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedService) {
      toast.error(locale==="en" ? "Please select a service" : "يرجى اختيار  نوع الخدمة");
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await PostRequestData(formData);
      if (result) {
        toast.success(locale==="ar" ? "تم إرسال طلبك بنجاح " : "Request submitted successfully");
        // Reset form
        setFormData({
          fullName: "",
          companyName: "",
          email: "",
          phone: "",
          contactMethod: "",
          preferredTime: "",
          serviceSlug: "",
          note: "",
        });
        setSelectedService(null);
      } else {
        toast.error("Error submitting request");
      }
    } catch (error) {
      console.error("Error:", error);
      toast.error("Error submitting request");
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass =
    "w-full h-12 rounded-md bg-white px-3 outline-none placeholder:text-gray-400";
  const labelClass = "text-white text-sm block mb-2";

  return (
    <section className="bg-[#f5f6f6] py-20">
      <div className="w-[85%] mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Text */}
          <div className="text-start">
            <h2 className="text-4xl font-bold text-[#111827] mb-6">
              {t("request.title")}
            </h2>

            <p className="text-gray-600 leading-10 text-xl whitespace-pre-line">
              {t("request.description")}
            </p>
          </div>

          {/* Form */}
          <div className="bg-[#5C9861] rounded-3xl p-8 w-full">
            <form className="space-y-5" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>
                    {t("request.fields.name.label")}
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    placeholder={t("request.fields.name.placeholder")}
                    className={inputClass}
                    required
                  />
                </div>

                <div>
                  <label className={labelClass}>
                    {t("request.fields.company.label")}
                  </label>
                  <input
                    type="text"
                    name="companyName"
                    value={formData.companyName}
                    onChange={handleInputChange}
                    placeholder={t("request.fields.company.placeholder")}
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>
                    {t("request.fields.email.label")}
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder={t("request.fields.email.placeholder")}
                    className={inputClass}
                    required
                  />
                </div>

                <div>
                  <label className={labelClass}>
                    {t("request.fields.phone.label")}
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    inputMode="tel"
                    placeholder={t("request.fields.phone.placeholder")}
                    className={inputClass}
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>
                    {t("request.fields.language.label")}
                  </label>
                  <input
                    type="text"
                    name="contactMethod"
                    value={formData.contactMethod}
                    onChange={handleInputChange}
                    placeholder={t("request.fields.language.placeholder")}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>
                    {t("request.fields.time.label")}
                  </label>
                  <input
                    type="text"
                    name="preferredTime"
                    value={formData.preferredTime}
                    onChange={handleInputChange}
                    placeholder={t("request.fields.time.placeholder")}
                    className={inputClass}
                  />
                </div>
              </div>

              {/* Service Selector with Search */}
              <div className="relative">
                <label className={labelClass}>
                  {t("request.fields.service.label")}
                </label>
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setIsSearchOpen(!isSearchOpen)}
                    className={`${inputClass} text-left flex justify-between items-center`}
                  >
                    {selectedService ? (locale === "ar" ? selectedService.titleAr : selectedService.titleEn) : t("request.fields.service.placeholder")}
                    <span className="text-gray-400">▼</span>
                  </button>

                  {isSearchOpen && (
                    <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-md shadow-lg z-10">
                      <input
                        type="text"
                        placeholder="Search services..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full px-3 py-2 border-b outline-none"
                        autoFocus
                      />
                      <div className="max-h-48 overflow-y-auto">
                        {filteredServices.length > 0 ? (
                          filteredServices.map((service) => (
                            <button
                              key={service.uniqueId}
                              type="button"
                              onClick={() => handleServiceSelect(service)}
                              className="w-full text-left px-3 py-2 hover:bg-gray-100 text-gray-800 border-b"
                            >
                              <div className="font-medium">{locale === "ar" ? service.titleAr : service.titleEn}</div>
                              <div className="text-xs text-gray-500">
                                {service.category === "legal" ? (locale === "ar" ? "الإقامة المميزة" : "Premium Residency") : (locale === "ar" ? "الخدمات الاستشارية" : "Consulting Services")}
                              </div>
                            </button>
                          ))
                        ) : (
                          <div className="px-3 py-2 text-gray-500 text-center">
                            No services found
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div>
                <label className={labelClass}>
                  {t("request.fields.notes.label")}
                </label>
                <textarea
                  name="note"
                  rows={4}
                  value={formData.note}
                  onChange={handleInputChange}
                  placeholder={t("request.fields.notes.placeholder")}
                  className="w-full rounded-md bg-white p-3 outline-none resize-none placeholder:text-gray-400"
                />
              </div>

              <div className="flex justify-start">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-white hover:bg-transparent hover:text-white border cursor-pointer text-[#5C9861] px-6 py-2 rounded-md font-medium hover:bg-gray-100 transition disabled:opacity-50"
                >
                  {t("request.submitButton")}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
          <Toaster position="bottom-center"  />
    </section>
  );
};
