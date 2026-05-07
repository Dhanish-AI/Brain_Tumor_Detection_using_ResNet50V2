import { TumorInfo } from "@/types";

/**
 * Detailed medical information about each tumor type.
 * Used in prediction results and the landing page.
 */
export const TUMOR_INFO: Record<string, TumorInfo> = {
  glioma: {
    name: "glioma",
    displayName: "Glioma",
    description:
      "Gliomas are primary brain tumors that originate from glial cells, which provide support and protection for neurons. They are categorized into different grades based on their aggressiveness.",
    causes: [
      "Genetic mutations in DNA of glial cells",
      "Prior exposure to high-dose ionizing radiation",
      "Rare hereditary syndromes (e.g., Neurofibromatosis type 1)",
    ],
    symptoms: [
      "Progressive headaches that are often worse in the morning",
      "New-onset seizures in adults",
      "Cognitive decline and memory impairment",
      "Personality changes or irritability",
      "Difficulty with balance and coordination",
    ],
    impacts: [
      "Motor Impairment: Weakness or paralysis on one side of the body.",
      "Sensory Loss: Numbness or tingling sensations in limbs.",
      "Communication: Difficulty speaking or understanding language (aphasia).",
      "Cognitive Health: Challenges with decision-making and concentration.",
    ],
    treatment: [
      "Maximal Safe Resection: Surgery to remove as much tumor as possible.",
      "Radiation Therapy: Targeted beams to destroy remaining cancer cells.",
      "Chemotherapy: Drugs like Temozolomide to inhibit tumor growth.",
      "Tumor Treating Fields (TTF): Portable device creating electric fields.",
    ],
    cure: "Low-grade gliomas may be curable with surgery. High-grade gliomas (Glioblastomas) are currently considered incurable but treatable to extend survival and quality of life through continuous clinical advancements.",
    color: "#f43f5e",
    icon: "🧠",
  },
  meningioma: {
    name: "meningioma",
    displayName: "Meningioma",
    description:
      "A meningioma is a tumor that arises from the meninges—the three layers of membranes that cover your brain and spinal cord. Most are slow-growing and non-cancerous.",
    causes: [
      "History of radiation therapy to the head",
      "Hormonal influences (more common in females)",
      "Genetic predisposition (NF2 mutations)",
    ],
    symptoms: [
      "Changes in vision, such as double vision or blurriness",
      "Gradual hearing loss or ringing in the ears (tinnitus)",
      "Loss of smell (anosmia)",
      "Localized headaches and morning nausea",
      "Weakness in localized muscle groups",
    ],
    impacts: [
      "Sensory Pressure: Vision and hearing loss due to localized pressure.",
      "Neurological Deficits: Focal seizures and localized motor weakness.",
      "Intracranial Pressure: Chronic nausea and persistent headaches.",
    ],
    treatment: [
      "Observation: 'Watch and wait' for small, slow-growing tumors.",
      "Surgical Removal: Complete excision is often the primary goal.",
      "Stereotactic Radiosurgery: High-dose radiation for hard-to-reach areas.",
      "Fractionated Radiation: For atypical or malignant meningiomas.",
    ],
    cure: "Most meningiomas (Grade 1) are successfully cured with complete surgical removal. Recurrence is more common in Grade 2 (atypical) and Grade 3 (malignant) cases.",
    color: "#fb923c",
    icon: "🛡️",
  },
  pituitary: {
    name: "pituitary",
    displayName: "Pituitary Tumor",
    description:
      "These are abnormal growths that develop in your pituitary gland. This small gland at the base of the brain regulates your body's most important hormones.",
    causes: [
      "Sporadic genetic mutations (non-hereditary in most cases)",
      "Multiple Endocrine Neoplasia Type 1 (MEN 1)",
      "Familial isolated pituitary adenoma (FIPA)",
    ],
    symptoms: [
      "Loss of peripheral vision (bitemporal hemianopsia)",
      "Unexplained weight gain or excessive fatigue",
      "Irregularity in menstrual cycles or reproductive issues",
      "Mood swings, anxiety, or depression",
      "Increased thirst and frequent urination",
    ],
    impacts: [
      "Hormonal Imbalance: Disruption of growth, metabolism, and reproduction.",
      "Visual Impairment: Direct pressure on the optic chiasm causing blindness.",
      "Metabolic Health: Impact on thyroid and adrenal gland functions.",
    ],
    treatment: [
      "Medication: Hormone-suppressing drugs (e.g., for prolactinomas).",
      "Endoscopic Surgery: Minimally invasive removal through the nasal passage.",
      "Gamma Knife: Focused radiation for non-surgical candidates.",
      "Hormone Replacement: To restore balance after treatment.",
    ],
    cure: "The majority of pituitary tumors are benign adenomas and have a high cure rate through surgery or medication. Success depends heavily on early detection and tumor size.",
    color: "#8b5cf6",
    icon: "⚡",
  },
  no_tumour: {
    name: "no_tumour",
    displayName: "No Tumor Detected",
    description:
      "The scan analysis indicates a healthy brain structure with no detectable mass. Continue maintaining cognitive health through proper nutrition and regular check-ups.",
    causes: [],
    symptoms: [],
    impacts: [
      "Healthy Brain: Normal cognitive, motor, and hormonal functions.",
      "Preventative Care: Importance of regular MRI screening for early detection.",
    ],
    treatment: [
      "Maintain a healthy diet rich in antioxidants.",
      "Regular physical activity for cerebral blood flow.",
      "Quality sleep for neurological repair.",
    ],
    cure: "No medical intervention required. Always monitor for new or persistent neurological symptoms and consult a specialist if they occur.",
    color: "#10b981",
    icon: "✅",
  },
};


/**
 * Navigation items for the dashboard sidebar.
 */
export const SIDEBAR_ITEMS = [
  { label: "Analyze", href: "/dashboard/analyze", icon: "Scan" },
  { label: "History", href: "/dashboard/history", icon: "History" },
  { label: "Profile", href: "/dashboard/profile", icon: "User" },
  { label: "Settings", href: "/dashboard/settings", icon: "Settings" },
] as const;

/**
 * Supported image file types for upload.
 */
export const ACCEPTED_IMAGE_TYPES = {
  "image/jpeg": [".jpg", ".jpeg"],
  "image/png": [".png"],
  "image/webp": [".webp"],
};

export const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
