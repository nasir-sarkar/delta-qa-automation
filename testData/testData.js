const searchData = [
    {
        text: "tracksuit",
        status: "2 results for “tracksuit”.",
        count: 2
    },
    {
        text: "DRESS",
        status: "1 result for “DRESS”.",
        count: 1
    },
    {
        text: "zzzz",
        status: "No product matches “zzzz”.",
        count: 0
    }
];

const filterData = [
    {
        value: "Men",
        title: "Men's Streetwear (6)",
        count: 6
    },
    {
        value: "Women",
        title: "Women's Streetwear (8)",
        count: 8
    },
    {
        value: "Tracksuits",
        title: "Tracksuits (2)",
        count: 2
    },
    {
        value: "Hoodies & Sweatshirts",
        title: "Hoodies & Sweatshirts (3)",
        count: 3
    },
    {
        value: "Jackets",
        title: "Jackets (3)",
        count: 3
    },
    {
        value: "Trousers",
        title: "Trousers (3)",
        count: 3
    },
    {
        value: "T-Shirts",
        title: "T-Shirts (2)",
        count: 2
    },
    {
        value: "Dresses & Skirts",
        title: "Dresses & Skirts (1)",
        count: 1
    },
    {
        value: "under-50",
        title: "Streetwear & Tracksuits (2)",
        count: 2
    },
    {
        value: "50-100",
        title: "Streetwear & Tracksuits (10)",
        count: 10
    },
    {
        value: "over-100",
        title: "Streetwear & Tracksuits (2)",
        count: 2
    }
];

const productData = [
    { id: "fleece-tracksuit", name: "Delta Fleece Tracksuit", price: "$180.00" },
    { id: "fleece-hoodie", name: "Delta Fleece Hoodie", price: "$65.00" },
    { id: "wind-shell-jacket", name: "Delta Wind Shell", price: "$95.00" },
    { id: "street-puffer", name: "Delta Street Puffer", price: "$150.00" },
    { id: "utility-cargo-pants", name: "Delta Utility Cargo Pants", price: "$75.00" },
    { id: "retro-track-pants", name: "Delta Retro Track Pants", price: "$60.00" },
    { id: "everyday-tee", name: "Delta Everyday Tee", price: "$35.00" },
    { id: "crew-sweatshirt", name: "Delta Crew Sweatshirt", price: "$55.00" },
    { id: "retro-track-jacket", name: "Delta Retro Track Jacket", price: "$70.00" },
    { id: "fleece-joggers", name: "Delta Fleece Joggers", price: "$55.00" },
    { id: "coach-jacket", name: "Delta Coach Jacket", price: "$85.00" },
    { id: "graphic-tee", name: "Delta Graphic Tee", price: "$30.00" },
    { id: "jersey-dress", name: "Delta Jersey Dress", price: "$50.00" },
    { id: "half-zip-fleece", name: "Delta Half-Zip Fleece", price: "$70.00" }
];

const shippingData = {
    email: "tester@example.com",
    fullName: "Nasir Sarkar",
    address: "House 10, Road 5",
    city: "Dhaka",
    postalCode: "1207"
};

const billingData = {
    address: "House 20, Road 8",
    city: "Chattogram",
    postalCode: "4000"
};

const cardData = {
    cardName: "Nasir Sarkar",
    cardNumber: "4242 4242 4242 4242",
    declinedNumber: "4000 0000 0000 0002",
    expiry: "12 / 30",
    cvc: "123"
};

const invalidLoginData = [
    {
        title: "empty email and password",
        email: "",
        password: "",
        emailError: "Enter an email address.",
        passwordError: "Enter your password."
    },
    {
        title: "wrong email format",
        email: "demo",
        password: "Demo1234",
        emailError: "Enter an email address, like alex@example.com.",
        passwordError: ""
    },
    {
        title: "wrong password",
        email: "demo@gooddeal.test",
        password: "Wrong1234",
        emailError: "",
        passwordError: "The email or the password is wrong. Check them, or create an account."
    }
];

const invalidPasswordData = ["abc12", "abcdefgh1", "Abcdefgh"];

export {searchData, filterData, productData, shippingData, billingData, cardData, invalidLoginData, invalidPasswordData};
