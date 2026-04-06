const data = [

  // ─── JANUARY ───
  { date: "2026-01-03", description: "Salary Credit",        category: "Income",        type: "income",  amount: 85000 },
  { date: "2026-01-06", description: "Freelance Payment",    category: "Income",        type: "income",  amount: 22000 },
  { date: "2026-01-05", description: "Amazon Purchase",      category: "Shopping",      type: "expense", amount: 3200  },
  { date: "2026-01-07", description: "Electricity Bill",     category: "Utilities",     type: "expense", amount: 1400  },
  { date: "2026-01-10", description: "Swiggy Order",         category: "Food",          type: "expense", amount: 650   },
  { date: "2026-01-12", description: "Netflix Subscription", category: "Entertainment", type: "expense", amount: 649   },
  { date: "2026-01-15", description: "Zomato Order",         category: "Food",          type: "expense", amount: 480   },
  { date: "2026-01-18", description: "Gym Membership",       category: "Health",        type: "expense", amount: 1200  },
  { date: "2026-01-20", description: "Uber Ride",            category: "Transport",     type: "expense", amount: 320   },
  { date: "2026-01-25", description: "Rent Payment",         category: "Housing",       type: "expense", amount: 18000 },

  // ─── FEBRUARY ───
  { date: "2026-02-03", description: "Salary Credit",        category: "Income",        type: "income",  amount: 85000 },
  { date: "2026-02-14", description: "Freelance Payment",    category: "Income",        type: "income",  amount: 18000 },
  { date: "2026-02-05", description: "Flipkart Purchase",    category: "Shopping",      type: "expense", amount: 5600  },
  { date: "2026-02-08", description: "Internet Bill",        category: "Utilities",     type: "expense", amount: 999   },
  { date: "2026-02-10", description: "Dinner Out",           category: "Food",          type: "expense", amount: 1800  },
  { date: "2026-02-13", description: "Spotify Premium",      category: "Entertainment", type: "expense", amount: 119   },
  { date: "2026-02-18", description: "Medical Checkup",      category: "Health",        type: "expense", amount: 2500  },
  { date: "2026-02-20", description: "Ola Ride",             category: "Transport",     type: "expense", amount: 210   },
  { date: "2026-02-22", description: "Grocery Store",        category: "Food",          type: "expense", amount: 3200  },
  { date: "2026-02-25", description: "Rent Payment",         category: "Housing",       type: "expense", amount: 18000 },

  // ─── MARCH ───
  { date: "2026-03-03", description: "Salary Credit",        category: "Income",        type: "income",  amount: 85000 },
  { date: "2026-03-16", description: "Bonus Credit",         category: "Income",        type: "income",  amount: 15000 },
  { date: "2026-03-06", description: "Myntra Purchase",      category: "Shopping",      type: "expense", amount: 2800  },
  { date: "2026-03-09", description: "Water Bill",           category: "Utilities",     type: "expense", amount: 450   },
  { date: "2026-03-11", description: "Swiggy Order",         category: "Food",          type: "expense", amount: 550   },
  { date: "2026-03-14", description: "Prime Video",          category: "Entertainment", type: "expense", amount: 299   },
  { date: "2026-03-19", description: "Pharmacy",             category: "Health",        type: "expense", amount: 780   },
  { date: "2026-03-21", description: "Metro Card Recharge",  category: "Transport",     type: "expense", amount: 500   },
  { date: "2026-03-24", description: "Restaurant Dinner",    category: "Food",          type: "expense", amount: 2100  },
  { date: "2026-03-25", description: "Rent Payment",         category: "Housing",       type: "expense", amount: 18000 },

  // ─── APRIL ───
  { date: "2026-04-03", description: "Salary Credit",        category: "Income",        type: "income",  amount: 85000 },
  { date: "2026-04-10", description: "Freelance Payment",    category: "Income",        type: "income",  amount: 25000 },
  { date: "2026-04-05", description: "Summer Clothes",       category: "Shopping",      type: "expense", amount: 4500  },
  { date: "2026-04-07", description: "Electricity Bill",     category: "Utilities",     type: "expense", amount: 1800  },
  { date: "2026-04-11", description: "Swiggy Order",         category: "Food",          type: "expense", amount: 720   },
  { date: "2026-04-13", description: "Netflix Subscription", category: "Entertainment", type: "expense", amount: 649   },
  { date: "2026-04-16", description: "Restaurant Lunch",     category: "Food",          type: "expense", amount: 1200  },
  { date: "2026-04-18", description: "Gym Membership",       category: "Health",        type: "expense", amount: 1200  },
  { date: "2026-04-21", description: "Cab Ride",             category: "Transport",     type: "expense", amount: 450   },
  { date: "2026-04-25", description: "Rent Payment",         category: "Housing",       type: "expense", amount: 18000 },

  // ─── MAY ───
  { date: "2026-05-03", description: "Salary Credit",        category: "Income",        type: "income",  amount: 85000 },
  { date: "2026-05-20", description: "Freelance Payment",    category: "Income",        type: "income",  amount: 30000 },
  { date: "2026-05-05", description: "Amazon Purchase",      category: "Shopping",      type: "expense", amount: 2100  },
  { date: "2026-05-07", description: "Electricity Bill",     category: "Utilities",     type: "expense", amount: 2200  },
  { date: "2026-05-10", description: "Zomato Order",         category: "Food",          type: "expense", amount: 890   },
  { date: "2026-05-13", description: "Spotify Premium",      category: "Entertainment", type: "expense", amount: 119   },
  { date: "2026-05-16", description: "Grocery Store",        category: "Food",          type: "expense", amount: 2800  },
  { date: "2026-05-19", description: "Doctor Visit",         category: "Health",        type: "expense", amount: 1500  },
  { date: "2026-05-22", description: "Metro Card Recharge",  category: "Transport",     type: "expense", amount: 500   },
  { date: "2026-05-25", description: "Rent Payment",         category: "Housing",       type: "expense", amount: 18000 },

  // ─── JUNE ───
  { date: "2026-06-03", description: "Salary Credit",        category: "Income",        type: "income",  amount: 85000 },
  { date: "2026-06-15", description: "Freelance Payment",    category: "Income",        type: "income",  amount: 20000 },
  { date: "2026-06-04", description: "Myntra Sale",          category: "Shopping",      type: "expense", amount: 6800  },
  { date: "2026-06-07", description: "Internet Bill",        category: "Utilities",     type: "expense", amount: 999   },
  { date: "2026-06-10", description: "Dinner Out",           category: "Food",          type: "expense", amount: 2200  },
  { date: "2026-06-12", description: "Prime Video",          category: "Entertainment", type: "expense", amount: 299   },
  { date: "2026-06-15", description: "Swiggy Order",         category: "Food",          type: "expense", amount: 670   },
  { date: "2026-06-18", description: "Gym Membership",       category: "Health",        type: "expense", amount: 1200  },
  { date: "2026-06-21", description: "Uber Ride",            category: "Transport",     type: "expense", amount: 380   },
  { date: "2026-06-25", description: "Rent Payment",         category: "Housing",       type: "expense", amount: 18000 },

  // ─── JULY ───
  { date: "2026-07-03", description: "Salary Credit",        category: "Income",        type: "income",  amount: 85000 },
  { date: "2026-07-12", description: "Freelance Payment",    category: "Income",        type: "income",  amount: 15000 },
  { date: "2026-07-05", description: "Amazon Purchase",      category: "Shopping",      type: "expense", amount: 3900  },
  { date: "2026-07-07", description: "Electricity Bill",     category: "Utilities",     type: "expense", amount: 2800  },
  { date: "2026-07-10", description: "Zomato Order",         category: "Food",          type: "expense", amount: 950   },
  { date: "2026-07-13", description: "Netflix Subscription", category: "Entertainment", type: "expense", amount: 649   },
  { date: "2026-07-16", description: "Grocery Store",        category: "Food",          type: "expense", amount: 3500  },
  { date: "2026-07-19", description: "Pharmacy",             category: "Health",        type: "expense", amount: 620   },
  { date: "2026-07-22", description: "Cab Ride",             category: "Transport",     type: "expense", amount: 490   },
  { date: "2026-07-25", description: "Rent Payment",         category: "Housing",       type: "expense", amount: 18000 },

  // ─── AUGUST ───
  { date: "2026-08-03", description: "Salary Credit",        category: "Income",        type: "income",  amount: 85000 },
  { date: "2026-08-18", description: "Bonus Credit",         category: "Income",        type: "income",  amount: 20000 },
  { date: "2026-08-05", description: "Flipkart Purchase",    category: "Shopping",      type: "expense", amount: 7200  },
  { date: "2026-08-07", description: "Water Bill",           category: "Utilities",     type: "expense", amount: 550   },
  { date: "2026-08-10", description: "Restaurant Dinner",    category: "Food",          type: "expense", amount: 2800  },
  { date: "2026-08-13", description: "Spotify Premium",      category: "Entertainment", type: "expense", amount: 119   },
  { date: "2026-08-16", description: "Swiggy Order",         category: "Food",          type: "expense", amount: 760   },
  { date: "2026-08-19", description: "Gym Membership",       category: "Health",        type: "expense", amount: 1200  },
  { date: "2026-08-22", description: "Metro Card Recharge",  category: "Transport",     type: "expense", amount: 500   },
  { date: "2026-08-25", description: "Rent Payment",         category: "Housing",       type: "expense", amount: 18000 },

  // ─── SEPTEMBER ───
  { date: "2026-09-03", description: "Salary Credit",        category: "Income",        type: "income",  amount: 85000 },
  { date: "2026-09-14", description: "Freelance Payment",    category: "Income",        type: "income",  amount: 28000 },
  { date: "2026-09-05", description: "Amazon Purchase",      category: "Shopping",      type: "expense", amount: 4100  },
  { date: "2026-09-07", description: "Electricity Bill",     category: "Utilities",     type: "expense", amount: 1600  },
  { date: "2026-09-10", description: "Dinner Out",           category: "Food",          type: "expense", amount: 1900  },
  { date: "2026-09-13", description: "Prime Video",          category: "Entertainment", type: "expense", amount: 299   },
  { date: "2026-09-16", description: "Grocery Store",        category: "Food",          type: "expense", amount: 2900  },
  { date: "2026-09-19", description: "Medical Checkup",      category: "Health",        type: "expense", amount: 3200  },
  { date: "2026-09-22", description: "Uber Ride",            category: "Transport",     type: "expense", amount: 410   },
  { date: "2026-09-25", description: "Rent Payment",         category: "Housing",       type: "expense", amount: 18000 },

  // ─── OCTOBER ───
  { date: "2026-10-03", description: "Salary Credit",        category: "Income",        type: "income",  amount: 85000 },
  { date: "2026-10-20", description: "Freelance Payment",    category: "Income",        type: "income",  amount: 18000 },
  { date: "2026-10-05", description: "Diwali Shopping",      category: "Shopping",      type: "expense", amount: 12000 },
  { date: "2026-10-07", description: "Internet Bill",        category: "Utilities",     type: "expense", amount: 999   },
  { date: "2026-10-10", description: "Restaurant Dinner",    category: "Food",          type: "expense", amount: 3200  },
  { date: "2026-10-13", description: "Netflix Subscription", category: "Entertainment", type: "expense", amount: 649   },
  { date: "2026-10-16", description: "Swiggy Order",         category: "Food",          type: "expense", amount: 980   },
  { date: "2026-10-19", description: "Gym Membership",       category: "Health",        type: "expense", amount: 1200  },
  { date: "2026-10-22", description: "Cab Ride",             category: "Transport",     type: "expense", amount: 650   },
  { date: "2026-10-25", description: "Rent Payment",         category: "Housing",       type: "expense", amount: 18000 },

  // ─── NOVEMBER ───
  { date: "2026-11-03", description: "Salary Credit",        category: "Income",        type: "income",  amount: 85000 },
  { date: "2026-11-15", description: "Freelance Payment",    category: "Income",        type: "income",  amount: 22000 },
  { date: "2026-11-05", description: "Myntra Purchase",      category: "Shopping",      type: "expense", amount: 3800  },
  { date: "2026-11-07", description: "Electricity Bill",     category: "Utilities",     type: "expense", amount: 1300  },
  { date: "2026-11-10", description: "Zomato Order",         category: "Food",          type: "expense", amount: 820   },
  { date: "2026-11-13", description: "Spotify Premium",      category: "Entertainment", type: "expense", amount: 119   },
  { date: "2026-11-16", description: "Grocery Store",        category: "Food",          type: "expense", amount: 2600  },
  { date: "2026-11-19", description: "Pharmacy",             category: "Health",        type: "expense", amount: 950   },
  { date: "2026-11-22", description: "Metro Card Recharge",  category: "Transport",     type: "expense", amount: 500   },
  { date: "2026-11-25", description: "Rent Payment",         category: "Housing",       type: "expense", amount: 18000 },

  // ─── DECEMBER ───
  { date: "2026-12-03", description: "Salary Credit",        category: "Income",        type: "income",  amount: 85000 },
  { date: "2026-12-15", description: "Year End Bonus",       category: "Income",        type: "income",  amount: 40000 },
  { date: "2026-12-05", description: "Christmas Shopping",   category: "Shopping",      type: "expense", amount: 9500  },
  { date: "2026-12-07", description: "Internet Bill",        category: "Utilities",     type: "expense", amount: 999   },
  { date: "2026-12-10", description: "Restaurant Dinner",    category: "Food",          type: "expense", amount: 4200  },
  { date: "2026-12-13", description: "Prime Video",          category: "Entertainment", type: "expense", amount: 299   },
  { date: "2026-12-16", description: "Swiggy Order",         category: "Food",          type: "expense", amount: 1100  },
  { date: "2026-12-19", description: "Gym Membership",       category: "Health",        type: "expense", amount: 1200  },
  { date: "2026-12-22", description: "Cab Ride",             category: "Transport",     type: "expense", amount: 780   },
  { date: "2026-12-25", description: "Rent Payment",         category: "Housing",       type: "expense", amount: 18000 },

];

export default data;