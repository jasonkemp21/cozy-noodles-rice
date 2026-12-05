/*
  Cozy Noodles & Rice concept: everything the owner is likely to edit lives in this file.
  Hours, phone, links, deals and the menu. No build step. Save the file and reload.

  Menu names and prices were copied from Cozy's own ordering page on December 2, 2026.
  Descriptions are shortened from the same page. Confirm all of it with the owner before launch.
*/
window.COZY = {
  name: "Cozy Noodles & Rice",
  phoneDisplay: "773.327.0100",
  phoneHref: "tel:+17733270100",
  email: "u2us@cozychicago.com",
  address: "3456 N. Sheffield Ave., Chicago, IL 60657",

  /* Open every day, 11:00 AM to 8:45 PM, Chicago time. 24 hour clock, minutes from midnight. */
  hours: { open: 11 * 60, close: 20 * 60 + 45, openLabel: "11 AM", closeLabel: "8:45 PM" },

  links: {
    ordering: "https://www.foodbooking.com/ordering/restaurant/menu?restaurant_uid=59ca3a01-a8a1-46c1-a4e2-3cf44baad96d",
    directions: "https://www.google.com/maps/dir/?api=1&destination=Cozy+Noodles+%26+Rice%2C+3456+N+Sheffield+Ave%2C+Chicago%2C+IL+60657",
    catering: "https://www.ezcater.com/catering/cozy-noodles-n-rice-3",
    appStore: "https://apps.apple.com/us/app/cozy-noodle-n-rice-chicago/id1497213552",
    googlePlay: "https://play.google.com/store/apps/details?id=com.foodbooking.cozynoodle",
    facebook: "https://www.facebook.com/CozyChicago",
    instagram: "https://www.instagram.com/chefteecozy/"
  },

  /* Pickup deal shown on the ordering page on December 2, 2026. Set to null to turn the tray hint off. */
  pickupDeal: { threshold: 45, reward: "free baby egg rolls" },

  /* Tags: "loved" = listed under Most Loved on the ordering page. "new" and "spicy" as marked there. */
  menu: [
    {
      id: "appetizers", title: "Appetizers", blurb: "Crispy, savory and made to share.",
      items: [
        ["Crab Rangoon", "Crispy wonton parcels with cream cheese, celery and seasoned crabmeat. Sweet and sour sauce.", 9.15, "loved"],
        ["Baby Egg Rolls", "6 pieces. Chicken and bean thread noodles. Sweet and sour sauce.", 6.75, "loved"],
        ["Vegetable Egg Rolls", "4 pieces. Bean thread noodles, carrots, onion and cabbage, hand-rolled daily.", 6.95, "loved"],
        ["Chicken Satay", "5 pieces. Grilled chicken breast marinated in Thai curry, with peanut sauce and cucumber salad.", 12.95],
        ["Cozy Mixed Appetizer", "3 crab rangoons, 3 baby egg rolls and 3 shrimp rolls.", 11.95],
        ["Shrimp Rolls", "6 pieces. Garlic-marinated shrimp in a crisp wrapper, with sweet chili.", 7.25],
        ["Steamed Pot Stickers", "6 pieces. Shrimp and garden vegetables, with sweet sesame sauce.", 6.95],
        ["Fried Pot Stickers", "6 pieces. Shrimp and garden vegetables, fried golden, with sweet sesame sauce.", 6.95],
        ["Steamed Shumai", "6 pieces. Shrimp dumplings topped with crispy garlic, with garlic soy sauce.", 7.95],
        ["Fried Shumai", "6 pieces. Shrimp dumplings fried golden, with sweet and sour sauce.", 7.95],
        ["Fried Tofu", "Deep-fried bean curd with sweet and sour sauce, ground peanut and green onion.", 6.95],
        ["Edamame", "Young soybeans steamed in the pod and tossed with salt.", 7.25],
        ["Cozy Wings", "6 pieces. Breaded and fried, with sweet and sour sauce.", 10.95],
        ["Spicy Korean BBQ Wings", "Breaded wings in sweet and spicy Korean BBQ sauce.", 12.25, "spicy"],
        ["Cozy Chicken Nuggets", "Boneless-wing style nuggets with sweet and sour sauce.", 7.95],
        ["Spicy Korean Chicken Nuggets", "Nuggets in sweet and spicy Korean BBQ sauce with sesame seeds.", 8.95, "spicy"],
        ["Honey Teriyaki Nuggets", "Nuggets in honey teriyaki sauce with sesame seeds.", 8.95, "new"]
      ]
    },
    {
      id: "soups", title: "Soups", blurb: "Hot broths for a breezy Chicago day.",
      items: [
        ["Chicken Noodles Soup", "Chicken and noodles in clear broth with Chinese broccoli, roasted garlic and scallions.", 7.25],
        ["Tom Yum", "Hot and sour broth with mushrooms, tomatoes, lemongrass and fresh lime juice.", 8.50],
        ["Tom Kar", "Coconut broth with lemongrass, citrus leaves, mushrooms, tomatoes and lime.", 9.95],
        ["Cozy Rice Soup", "Jasmine rice in house broth with scallions, cilantro, roasted garlic and black pepper.", 6.95],
        ["Vegetable Tofu Soup", "Bean curd and assorted vegetables in clear vegetable broth.", 7.25],
        ["Cozy Dumpling Soup", "Shrimp dumplings in clear broth with napa, green onion and roasted garlic.", 7.50, "new"]
      ]
    },
    {
      id: "salads", title: "Salads", blurb: "Crisp greens and bold Thai dressings.",
      items: [
        ["Cucumber Salad", "Fresh cucumber in sweet and sour vinaigrette, topped with carrots.", 4.50],
        ["Sesame Chicken Salad", "Mixed greens, tomatoes, cucumbers, green onions and cilantro with garlic chicken breast and sesame dressing.", 13.95],
        ["Chicken Salad", "Steamed chicken breast with onions, carrots, lettuce, cilantro, tomatoes and lime juice.", 12.95],
        ["Beef Salad", "Steamed beef with onions, hot peppers, carrots, lettuce, red cabbage, cilantro, tomatoes and lime juice.", 13.95, "spicy"],
        ["Cozy Tofu Salad", "Fried tofu with onions, hot peppers, carrots and lime juice, served with fresh vegetables.", 12.95, "spicy"],
        ["Shrimp Salad", "Steamed shrimp with onions, hot pepper, carrot, lettuce, cilantro, tomatoes and lime juice.", 14.25],
        ["Woonsen Salad", "Glass noodles with green and red onions, hot peppers, carrots, lettuce, red cabbage, cilantro, tomatoes and lime juice.", 12.95]
      ]
    },
    {
      id: "noodles", title: "Noodles", blurb: "Cozy classics since 2003.",
      items: [
        ["Pad Thai", "Thin rice noodles in tangy sauce with egg, bean sprouts and scallions. Peanuts and lime on the side.", 13.25, "loved"],
        ["Pad See Eiw", "Wide rice noodles with egg, broccoli and sweet dark soy.", 13.25, "loved"],
        ["Pad Kee Mao (Drunken Noodles)", "Spicy wide rice noodles with egg, Thai basil, carrots, green beans and bell pepper.", 13.95, "loved spicy"],
        ["Pad Woon Sen", "Glass noodles with egg, green peas, carrots, scallions and bean sprouts.", 13.25],
        ["Crazy Noodles", "Wide rice noodles with chicken, egg, carrot, bean sprouts and zucchini.", 13.25],
        ["Lard Na", "Crispy wide rice noodles topped with chicken and broccoli in house gravy.", 13.25],
        ["Golden Noodles", "Egg noodles with broccoli, zucchini, carrots and mushrooms.", 13.95],
        ["Noodles Mixed Vegetables", "Crispy wide rice noodles topped with garden vegetables in garlic gravy.", 13.95],
        ["Noodles Panang", "Panang curry with coconut milk, bell peppers and Thai basil over crispy wide rice noodles.", 14.95],
        ["Garlic Chicken Noodles", "Egg noodles with crushed peanut, topped with garlic chicken. Also with tofu, beef or vegetables.", 13.95],
        ["Bamee Noodles", "Egg noodles with BBQ pork, fried wonton, crab meat, bean sprouts and crushed peanuts.", 14.95],
        ["Dumpling Noodles", "Egg noodle soup with BBQ pork, Chinese broccoli and shrimp dumplings in clear broth.", 15.25],
        ["Cozy Tonkatsu Dumpling Ramen", "Ramen with shrimp dumplings, Chinese broccoli and Hong Kong style BBQ pork.", 15.95],
        ["Crispy Pad Thai", "Crisp noodles with bean sprouts, egg and green onion in sweet and tangy sauce. Peanuts and lime.", 13.75],
        ["Crispy Pad See Eiw", "A crisp noodle nest with broccoli, egg and sweet soy.", 13.75],
        ["Crispy Drunken Noodle", "A crisp noodle nest with Thai basil, chili and red bell pepper.", 13.75, "spicy"],
        ["Woonsen Pad Thai", "Glass noodles with bean sprouts, green onions and egg in pad thai sauce. Lime and peanut.", 13.75],
        ["Woon Sen Pad Khee Mao", "Glass noodles with egg, Thai basil, carrots, green beans and red bell peppers.", 13.75],
        ["Veggie Delight Noodles", "Flat rice noodles seared with seasonal vegetables and greens in house sauce.", 13.95]
      ]
    },
    {
      id: "fried-rice", title: "Fried rice", blurb: "Wok-tossed over high heat.",
      items: [
        ["Fried Rice", "Jasmine rice with egg, carrot, yellow onion and green peas in Thai soy sauce. Choice of meat.", 12.95, "loved"],
        ["Thai Fried Rice", "Street-food style, with egg, yellow onion and bean sprouts.", 12.95],
        ["Spicy Fried Rice", "Green curry paste, egg, carrot, green beans, basil and jalapeno.", 12.95, "spicy"],
        ["Spicy Fried Rice with Red Curry", "Red curry paste, egg, carrot, green beans, basil and jalapeno.", 12.95, "spicy"],
        ["Curry Fried Rice (Malaysian Fried Rice)", "Egg, carrot, yellow onion and green peas with curry powder.", 12.95],
        ["Thai Chili Paste Fried Rice", "Egg, carrot, yellow onion and green peas in Thai chili paste.", 12.95],
        ["Vegan Fried Rice", "Carrots, yellow onions and green peas with garden vegetables or tofu in shiitake mushroom soy sauce.", 13.50],
        ["Pineapple Fried Rice (Hawaiian Style)", "Egg, carrots, yellow onions, pineapple, cashews and green peas.", 13.95],
        ["Sriracha Fried Rice", "Breaded chicken, egg, carrot, yellow onion and green peas in Sriracha sauce. Cilantro and lime.", 14.95, "spicy"],
        ["Combination Fried Rice (Happy Bleacher)", "Shrimp, beef and chicken with egg, carrots, yellow onions and green peas.", 16.95],
        ["Breakfast Fried Rice", "Breaded chicken, bacon, egg, carrots, yellow onions and green peas in Cozy style ketchup.", 16.95],
        ["Chef Tee's Rice (Marathon Fried Rice)", "Organic jasmine brown rice, red rice and riceberry rice with chicken, egg, green bean, broccoli, basil, tomato and sweet bell pepper. Cooked with olive oil.", 16.95],
        ["Shrimp Paste Fried Rice", "Jasmine rice with shrimp, egg, carrot and onion, flavored with garlic and herb shrimp paste.", 17.95, "new"],
        ["Barbecue Pork Fried Rice", "Egg, carrots, yellow onions and green peas with Hong Kong style barbecue pork.", 18.20]
      ]
    },
    {
      id: "curries", title: "Curries", blurb: "Coconut broth, fresh Thai herbs.",
      items: [
        ["Mild Curry", "Yellow curry with coconut milk, potato and green peas.", 15.25],
        ["Red Curry", "Red chili paste and coconut milk with bamboo shoots, green peas, bell pepper, carrot and Thai basil.", 15.25, "spicy"],
        ["Pa-nang Curry", "Carrot, sweet bell pepper, coconut milk and Thai basil.", 15.25],
        ["Spicy Green Curry", "Coconut milk, bamboo shoot, green peas, jalapeno, carrot, Thai basil and Thai chili oil.", 16.25, "new spicy"]
      ]
    },
    {
      id: "entrees", title: "Entrees", blurb: "Comfort dishes from the wok.",
      items: [
        ["Cozy Orange Chicken", "Crispy chicken in tangy citrus sauce. With steamed rice.", 14.95, "loved"],
        ["Spicy Basil Leaves", "Minced chicken or your choice of protein with garlic, sweet basil, bell pepper, yellow onions, carrots and jalapenos.", 13.95, "spicy"],
        ["Thai Style Basil Chicken", "Minced chicken with garlic, sweet basil, yellow onion and jalapenos in brown sauce.", 13.75, "new spicy"],
        ["Pad Prik", "Choice of protein with Thai red curry paste, garlic, onions, carrots, basil, bamboo shoots and bell pepper. Mild, medium or spicy. With jasmine rice.", 15.95],
        ["Mixed Vegetables", "Broccoli, carrot, napa, green bean, Chinese broccoli and zucchini with garlic and oyster sauce. With jasmine rice.", 13.95],
        ["Rama Special", "Choice of protein on steamed broccoli, topped with house peanut sauce. With jasmine rice.", 13.95],
        ["Cashew Stir-fry", "Chicken breast or your choice of protein with cashews, onion, pineapple, red bell pepper, carrot and dry hot pepper.", 15.95],
        ["Stir-fried Broccoli with Garlic", "Broccoli with garlic and ginger in light soy sauce. Chicken, tofu, beef, BBQ pork or shrimp.", 13.95],
        ["Ginger Stir-fry", "Choice of protein with young ginger, yellow onion, carrots, green onion and dry hot pepper. With jasmine rice.", 13.95],
        ["Garlic Chicken", "Chicken with garlic and black pepper in Cozy gravy, with steamed broccoli.", 13.95],
        ["Thai Garlic and Pepper Chicken", "Chicken breast with garlic and black pepper in Thai soy sauce, topped with scallion and red onion. With jasmine rice.", 13.95]
      ]
    },
    {
      id: "comfort", title: "Cozy comfort", blurb: "Kung Pao, Chow Mein and friends.",
      items: [
        ["Kung Pao Chicken", "Breaded chicken, whole cashews and red bell pepper in garlic glaze. With jasmine rice.", 15.25],
        ["Sesame Chicken", "Crispy chicken in honey soy glaze with toasted sesame seeds. With jasmine rice.", 15.25],
        ["General Tso's Chicken", "Crispy battered chicken in mildly spicy garlic chili sauce with yellow onions, jalapenos and dry hot pepper. With jasmine rice.", 14.95],
        ["Mongolian Beef", "Sliced steak with scallions and yellow onion in garlic glaze. With steamed rice.", 15.95],
        ["Chop Suey", "Market vegetables with bean sprouts in garlic brown sauce. Chicken, tofu, beef or shrimp. With jasmine rice.", 15.25],
        ["Chow Mein", "Egg noodles with bean sprouts, egg, carrot, zucchini and broccoli in dark soy sauce.", 13.95],
        ["Chow Fun", "Wide rice noodles with bean sprouts, egg, carrot, zucchini and green onions in dark soy sauce.", 13.95],
        ["Singapore Noodles", "Wide rice noodles with madras curry, eggs, carrots, zucchini and bean sprouts.", 13.95],
        ["Yaki Soba", "Japanese-style egg noodles with seasonal vegetables in savory-sweet soy sauce.", 13.95]
      ]
    },
    {
      id: "ballpark", title: "Ballpark Favorites", blurb: "Game-day noodles and rice. The names are Chef Tee's.",
      items: [
        ["Wrigley Forever", "Combination drunken noodles: wide rice noodles with shrimp, beef, chicken, egg, basil, carrots, green beans and sweet bell pepper.", 16.95, "spicy"],
        ["It's Gonna Happen (Again)", "Sriracha fried rice with breaded chicken, egg, onions, green peas and carrots. Cilantro and lime.", 14.95, "spicy"],
        ["Cozy Marquee", "Thai crispy chicken salad with onions, hot peppers, carrots, lettuce and fresh lime juice.", 14.95],
        ["I Love Youuuuuu", "Udon drunken noodles with egg, sweet basil, carrots, green beans and bell peppers in sweet soy glaze.", 15.95, "spicy"],
        ["Miracle on Clark", "Chef Tee's Rice: brown rice, red rice and riceberry rice with chicken, tomato, broccoli, basil and sweet bell pepper.", 16.95],
        ["World Series Game Seven", "Pad Thai with fresh thin homemade rice noodles, chicken, green onions and bean sprouts. Lime and peanut on the side.", 14.95],
        ["Addison Red Line", "Thai curry ramen: spicy panang with coconut milk, carrot, sweet bell peppers and basil over thin egg noodles with chili oil.", 14.95, "spicy"],
        ["Rookie of the Year", "Bacon Pad Thai with green onions, eggs, bean sprouts and roasted peanut, topped with mozzarella and crispy bacon.", 16.95],
        ["Happy Bleachers", "Combination fried rice with shrimp, chicken, beef, egg, yellow onion, green peas and carrots.", 16.95],
        ["Spicy Suzuki", "Combination drunken noodles on spinach noodle, with chicken, beef, shrimp, egg, carrot, sweet pepper, green bean and basil.", 16.95, "new spicy"],
        ["HAPP(Y) Noodles", "Spinach noodle with crushed peanut, topped with Thai garlic and pepper chicken and broccoli.", 14.95],
        ["J-Hay's Breakfast", "Breakfast fried rice with fried chicken, bacon, egg, onion, green peas and carrot in Cozy style ketchup.", 16.95],
        ["Nico's Chicken", "Orange chicken in sweet and tangy orange sauce, with steamed broccoli.", 14.95],
        ["All Star Chicken!", "Sesame chicken with house sesame sauce. With jasmine rice.", 15.25],
        ["Javier's Snack", "Thai candied peanuts made by Chef Tee: peanuts, coconut milk, sugar, a hint of coffee, cocoa powder and sesame seeds.", 5.95]
      ]
    },
    {
      id: "sides", title: "Sides", blurb: "Little touches to finish the meal.",
      items: [
        ["Jasmine Rice", "", 1.99],
        ["Brown Rice", "", 3.25],
        ["Peanut Sauce", "", 3.00],
        ["Crispy Wide Noodles", "", 3.00],
        ["Steamed Vegetables", "", 3.50],
        ["Steamed Chicken", "", 4.50],
        ["Steamed Tofu", "", 4.50],
        ["Unstoppable Candied Peanuts", "Thai candied peanuts, made fresh by Chef Tee.", 5.95, "loved"]
      ]
    },
    {
      id: "drinks", title: "Drinks", blurb: "Cool, sweet sips for bold spice. Cozy is BYOB.",
      items: [
        ["Thai Iced Tea", "", 5.95],
        ["Thai Iced Tea with Boba", "", 6.45, "new"],
        ["Thai Iced Coffee", "", 5.95],
        ["Thai Iced Coffee with Boba", "", 6.45, "new"],
        ["Thai Matcha Boba Milk Tea", "Thai jasmine green tea, creamy and sweet, over tapioca pearls and crushed ice.", 6.50, "loved new"],
        ["Ube Boba Milk Tea", "Purple yam milk tea with boba.", 6.45, "new"],
        ["Brown Sugar Milk Tea with Boba", "Black tea with caramelized brown sugar syrup, whole milk and brown sugar boba.", 7.50, "loved"],
        ["Bubble Tea Latte", "", 6.25],
        ["Smoothies", "", 6.25],
        ["Hot Tea", "", 3.00],
        ["Unsweetened Iced Tea", "", 2.00],
        ["Soda", "", 2.25],
        ["Bottle of Water", "", 2.25],
        ["Topo Chico", "Mineral water in a glass bottle.", 4.00],
        ["Mexican Coke", "Coca-Cola in a glass bottle.", 4.00]
      ]
    }
  ]
};
