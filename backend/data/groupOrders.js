const groupOrders = [
  {
    productName: 'Organic Arabica Coffee Beans',
    targetQuantity: 100,
    price: 24.99,
    groupDiscountPrice: 22.00,
    location: {
      type: 'Point',
      coordinates: [-73.935242, 40.730610], // New York, NY
    },
    expiresAt: new Date(new Date().setDate(new Date().getDate() + 7)), // 7 days from now
    participants: [
      {
        quantity: 20,
      },
      {
        quantity: 15,
      },
    ],
  },
  {
    productName: 'Gourmet Dark Chocolate Bar',
    targetQuantity: 200,
    price: 5.99,
    groupDiscountPrice: 5.00,
    location: {
      type: 'Point',
      coordinates: [-118.243683, 34.052235], // Los Angeles, CA
    },
    expiresAt: new Date(new Date().setDate(new Date().getDate() + 10)), // 10 days from now
    participants: [
      {
        quantity: 50,
      },
    ],
  },
];

module.exports = groupOrders;
