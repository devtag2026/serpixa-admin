"use client";
import { useEffect, useMemo, useState } from "react";
import { HiX } from "react-icons/hi";
import { useTranslation } from "@/i18n/context";

/**
 * Reusable form modal for creating / editing a plan
 */
export default function PlanFormModal({
  isOpen,
  onClose,
  onSubmit,
  isPending = false,
  title = "Create Plan",
  submitLabel = "Save Plan",
  initialData = null,
}) {
  const { t } = useTranslation();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [planType, setPlanType] = useState("subscription");
  const [price, setPrice] = useState(""); // dollars
  const [currency, setCurrency] = useState("USD");
  const [billingPeriod, setBillingPeriod] = useState("monthly");
  const [stripeProductId, setStripeProductId] = useState("");
  const [stripePriceId, setStripePriceId] = useState("");
  const [featuresText, setFeaturesText] = useState("");
  const [isActive, setIsActive] = useState(true);
  const [isPopular, setIsPopular] = useState(false);

  const [limits, setLimits] = useState({
    searches_per_month: "",
    api_calls_per_month: "",
    seo_audits: "",
    geo_audits: "",
    gbp_audits: "",
    ai_generations: "",
  });

  const [credits, setCredits] = useState({
    seo_audits: "",
    geo_audits: "",
    gbp_audits: "",
    ai_generations: "",
  });

  useEffect(() => {
    if (!isOpen) return;

    if (initialData) {
      setName(initialData.name || "");
      setDescription(initialData.description || "");
      setPlanType(initialData.plan_type || "subscription");
      setPrice(initialData.price != null ? (initialData.price / 100).toString() : "");
      setCurrency(initialData.currency || "USD");
      setBillingPeriod(initialData.billing_period || "monthly");
      setStripeProductId(initialData.stripe_product_id || "");
      setStripePriceId(initialData.stripe_price_id || "");
      setFeaturesText((initialData.features || []).join("\n"));
      setIsActive(initialData.is_active !== false);
      setIsPopular(initialData.is_popular || false);
      setLimits({
        searches_per_month: initialData.limits?.searches_per_month ? initialData.limits.searches_per_month.toString() : "",
        api_calls_per_month: initialData.limits?.api_calls_per_month ? initialData.limits.api_calls_per_month.toString() : "",
        seo_audits: initialData.limits?.seo_audits ? initialData.limits.seo_audits.toString() : "",
        geo_audits: initialData.limits?.geo_audits ? initialData.limits.geo_audits.toString() : "",
        gbp_audits: initialData.limits?.gbp_audits ? initialData.limits.gbp_audits.toString() : "",
        ai_generations: initialData.limits?.ai_generations ? initialData.limits.ai_generations.toString() : "",
      });
      setCredits({
        seo_audits: initialData.credits?.seo_audits ? initialData.credits.seo_audits.toString() : "",
        geo_audits: initialData.credits?.geo_audits ? initialData.credits.geo_audits.toString() : "",
        gbp_audits: initialData.credits?.gbp_audits ? initialData.credits.gbp_audits.toString() : "",
        ai_generations: initialData.credits?.ai_generations ? initialData.credits.ai_generations.toString() : "",
      });
    } else {
      setName("");
      setDescription("");
      setPlanType("subscription");
      setPrice("");
      setCurrency("USD");
      setBillingPeriod("monthly");
      setStripeProductId("");
      setStripePriceId("");
      setFeaturesText("");
      setIsActive(true);
      setIsPopular(false);
      setLimits({
        searches_per_month: "",
        api_calls_per_month: "",
        seo_audits: "",
        geo_audits: "",
        gbp_audits: "",
        ai_generations: "",
      });
      setCredits({
        seo_audits: "",
        geo_audits: "",
        gbp_audits: "",
        ai_generations: "",
      });
    }
  }, [isOpen, initialData]);

  const featureList = useMemo(() => {
    return featuresText
      .split(/\n|,/)
      .map((f) => f.trim())
      .filter(Boolean);
  }, [featuresText]);

  const handleLimitChange = (key, value) => {
    // Allow empty string or valid numbers
    if (value === "" || (!isNaN(value) && Number(value) >= 0)) {
      setLimits((prev) => ({ ...prev, [key]: value }));
    }
  };

  const handleCreditChange = (key, value) => {
    // Allow empty string or valid numbers
    if (value === "" || (!isNaN(value) && Number(value) >= 0)) {
      setCredits((prev) => ({ ...prev, [key]: value }));
    }
  };

  const handleSubmit = () => {
    // Convert string values to numbers (default to 0 if empty)
    const numericLimits = {
      searches_per_month: parseInt(limits.searches_per_month) || 0,
      api_calls_per_month: parseInt(limits.api_calls_per_month) || 0,
      seo_audits: parseInt(limits.seo_audits) || 0,
      geo_audits: parseInt(limits.geo_audits) || 0,
      gbp_audits: parseInt(limits.gbp_audits) || 0,
      ai_generations: parseInt(limits.ai_generations) || 0,
    };

    const numericCredits = {
      seo_audits: parseInt(credits.seo_audits) || 0,
      geo_audits: parseInt(credits.geo_audits) || 0,
      gbp_audits: parseInt(credits.gbp_audits) || 0,
      ai_generations: parseInt(credits.ai_generations) || 0,
    };

    const planData = {
      name,
      description,
      plan_type: planType,
      price: Math.round(Number(price || 0) * 100), // convert dollars to cents
      currency,
      billing_period: planType === "subscription" ? billingPeriod : "one_time",
      stripe_product_id: stripeProductId || undefined,
      stripe_price_id: stripePriceId,
      features: featureList,
      limits: numericLimits,
      credits: numericCredits,
      is_active: isActive,
      is_popular: isPopular,
    };

    onSubmit(planData);
  };

  if (!isOpen) return null;

  const renderNumberInput = (label, value, onChange, step = 1) => (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      <input
        type="number"
        step={step}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
        min="0"
        placeholder="0"
      />
    </div>
  );

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/50 p-4">
      <div
        className="bg-white rounded-2xl shadow-2xl max-w-5xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
            <p className="text-sm text-gray-500 mt-1">{t("plans.form.subtitle")}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <HiX className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Basic Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{t("plans.form.name")}</label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
                placeholder={t("plans.form.namePlaceholder")}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{t("plans.form.planType")}</label>
              <select
                value={planType}
                onChange={(e) => setPlanType(e.target.value)}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
              >
                <option value="subscription">{t("plans.planType.subscription")}</option>
                <option value="addon">{t("plans.planType.addon")}</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">{t("plans.form.description")}</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={2}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
                placeholder={t("plans.form.descriptionPlaceholder")}
              />
            </div>
          </div>

          {/* Pricing */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {renderNumberInput(t("plans.form.price"), price, setPrice, "0.01")}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{t("plans.form.currency")}</label>
              <input
                value={currency}
                onChange={(e) => setCurrency(e.target.value.toUpperCase())}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{t("plans.form.billingPeriod")}</label>
              <select
                value={billingPeriod}
                onChange={(e) => setBillingPeriod(e.target.value)}
                disabled={planType !== "subscription"}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary disabled:bg-gray-100"
              >
                <option value="monthly">{t("plans.billingPeriod.monthly")}</option>
                <option value="yearly">{t("plans.billingPeriod.yearly")}</option>
                <option value="one_time">{t("plans.billingPeriod.oneTime")}</option>
              </select>
            </div>
          </div>

          {/* Stripe IDs */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{t("plans.form.stripeProductId")}</label>
              <input
                value={stripeProductId}
                onChange={(e) => setStripeProductId(e.target.value)}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
                placeholder={t("plans.form.stripeProductIdPlaceholder")}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{t("plans.form.stripePriceId")}</label>
              <input
                value={stripePriceId}
                onChange={(e) => setStripePriceId(e.target.value)}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
                placeholder={t("plans.form.stripePriceIdPlaceholder")}
              />
            </div>
          </div>

          {/* Features */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">{t("plans.form.features")}</label>
            <textarea
              value={featuresText}
              onChange={(e) => setFeaturesText(e.target.value)}
              rows={3}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
              placeholder={t("plans.form.featuresPlaceholder")}
            />
          </div>

          {/* Limits & Credits */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="p-4 border border-gray-200 rounded-xl">
              <h3 className="text-sm font-semibold text-gray-800 mb-3">{t("plans.form.subscriptionLimits")}</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {renderNumberInput(t("plans.form.seoAudits"), limits.seo_audits, (v) => handleLimitChange("seo_audits", v))}
                {renderNumberInput(t("plans.form.geoAudits"), limits.geo_audits, (v) => handleLimitChange("geo_audits", v))}
                {renderNumberInput(t("plans.form.gbpAudits"), limits.gbp_audits, (v) => handleLimitChange("gbp_audits", v))}
                {renderNumberInput(t("plans.form.aiGenerations"), limits.ai_generations, (v) => handleLimitChange("ai_generations", v))}
                {renderNumberInput(t("plans.form.searchesPerMonth"), limits.searches_per_month, (v) => handleLimitChange("searches_per_month", v))}
                {renderNumberInput(t("plans.form.apiCallsPerMonth"), limits.api_calls_per_month, (v) => handleLimitChange("api_calls_per_month", v))}
              </div>
            </div>

            <div className="p-4 border border-gray-200 rounded-xl">
              <h3 className="text-sm font-semibold text-gray-800 mb-3">{t("plans.form.addonCredits")}</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {renderNumberInput(t("plans.form.seoCredits"), credits.seo_audits, (v) => handleCreditChange("seo_audits", v))}
                {renderNumberInput(t("plans.form.geoCredits"), credits.geo_audits, (v) => handleCreditChange("geo_audits", v))}
                {renderNumberInput(t("plans.form.gbpCredits"), credits.gbp_audits, (v) => handleCreditChange("gbp_audits", v))}
                {renderNumberInput(t("plans.form.aiCredits"), credits.ai_generations, (v) => handleCreditChange("ai_generations", v))}
              </div>
              <p className="text-xs text-gray-500 mt-2">
                {t("plans.form.creditsNote")}
              </p>
            </div>
          </div>

          {/* Flags */}
          <div className="flex flex-wrap items-center gap-6">
            <label className="flex items-center gap-2 text-sm text-gray-700">
              <input
                type="checkbox"
                checked={isActive}
                onChange={(e) => setIsActive(e.target.checked)}
                className="rounded border-gray-300 text-primary focus:ring-primary"
              />
              {t("plans.form.active")}
            </label>
            <label className="flex items-center gap-2 text-sm text-gray-700">
              <input
                type="checkbox"
                checked={isPopular}
                onChange={(e) => setIsPopular(e.target.checked)}
                className="rounded border-gray-300 text-primary focus:ring-primary"
              />
              {t("plans.form.popular")}
            </label>
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-200 bg-gray-50/60">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50"
          >
            {t("plans.form.cancel")}
          </button>
          <button
            onClick={handleSubmit}
            disabled={isPending}
            className="px-4 py-2 text-sm font-semibold text-white bg-primary rounded-lg hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isPending ? t("plans.form.saving") : submitLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

