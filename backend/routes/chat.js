const express = require('express');
const router = express.Router();

// Predefined responses for common queries
const predefinedResponses = {
  'hello': 'Hello! I\'m your Property Assistant. How can I help you today?',
  'hi': 'Hi there! I\'m here to help you with property-related queries.',
  'help': 'I can help you with:\n1. Property searches\n2. Information about urban and rural properties\n3. Property market queries\n4. Details about DORIS, DLR, CERSAI, and MCA21\nWhat would you like to know?',
  'search': 'You can search for properties in two ways:\n1. Urban Properties: Use the urban search feature with address, owner name, or registration number\n2. Rural Properties: Use the rural search feature with khasra number or survey number',
  'urban': 'Urban properties are properties located in cities and towns. You can search them using:\n- Address\n- Owner name\n- Registration number\n- Property type',
  'rural': 'Rural properties are agricultural or non-urban properties. You can search them using:\n- Khasra number\n- Survey number\n- Land type\n- Owner name',
  'doris': 'DORIS (Delhi Online Registration Information System) is a platform for property registration in Delhi. It provides information about property ownership and registration details.',
  'dlr': 'DLR (Department of Land Resources) manages rural land records and provides information about rural properties.',
  'cersai': 'CERSAI (Central Registry of Securitisation Asset Reconstruction and Security Interest) maintains records of property transactions and security interests.',
  'mca21': 'MCA21 is the Ministry of Corporate Affairs portal that provides information about company properties and assets.',
  'property': 'Properties can be searched based on:\n1. Location\n2. Owner details\n3. Registration number\n4. Property type\n5. Land type (for rural properties)',
  'market': 'The property market information includes:\n1. Current property values\n2. Market trends\n3. Property availability\n4. Investment opportunities',
  'default': 'I can help you with property-related queries. Please ask about:\n- Property search\n- Urban/Rural properties\n- DORIS/DLR/CERSAI/MCA21\n- Property market information'
};

// Function to find the best matching response
const getResponse = (message) => {
  const lowerMessage = message.toLowerCase();
  
  // Check for exact matches
  for (const [key, response] of Object.entries(predefinedResponses)) {
    if (lowerMessage.includes(key)) {
      return response;
    }
  }
  
  // Check for partial matches
  if (lowerMessage.includes('search') || lowerMessage.includes('find')) {
    return predefinedResponses['search'];
  }
  if (lowerMessage.includes('urban') || lowerMessage.includes('city')) {
    return predefinedResponses['urban'];
  }
  if (lowerMessage.includes('rural') || lowerMessage.includes('village')) {
    return predefinedResponses['rural'];
  }
  if (lowerMessage.includes('property') || lowerMessage.includes('land')) {
    return predefinedResponses['property'];
  }
  if (lowerMessage.includes('market') || lowerMessage.includes('price')) {
    return predefinedResponses['market'];
  }
  
  // Default response
  return predefinedResponses['default'];
};

router.post('/api/chat', async (req, res) => {
  try {
    const { message } = req.body;
    const response = getResponse(message);
    res.json({ response });
  } catch (error) {
    console.error('Error in chat endpoint:', error);
    res.status(500).json({ error: 'Failed to process chat request' });
  }
});

module.exports = router; 