import Contact from "../models/Contact.js";

// @desc    Submit a contact inquiry
// @route   POST /api/contacts
// @access  Public
export const createContact = async (req, res) => {
  try {
    const { name, email, message, purpose } = req.body;

    const contact = new Contact({
      name,
      email,
      message,
      purpose,
    });

    const createdContact = await contact.save();
    res.status(201).json({ message: "Inquiry submitted successfully", contact: createdContact });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all contact inquiries
// @route   GET /api/contacts
// @access  Admin
export const getContacts = async (req, res) => {
  try {
     if (req.user.role !== "admin") {
         return res.status(403).json({ message: "Not authorized" });
     }
    const contacts = await Contact.find({}).sort({ createdAt: -1 });
    res.json(contacts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update contact inquiry status
// @route   PUT /api/contacts/:id
// @access  Admin
export const updateContactStatus = async (req, res) => {
  try {
     if (req.user.role !== "admin") {
         return res.status(403).json({ message: "Not authorized" });
     }
    const { status } = req.body;
    const contact = await Contact.findById(req.params.id);

    if (contact) {
      contact.status = status;
      const updatedContact = await contact.save();
      res.json(updatedContact);
    } else {
      res.status(404).json({ message: "Contact not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
