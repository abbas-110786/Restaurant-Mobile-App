# 🍽️ Restaurant Mobile App

A modern, feature-rich restaurant mobile application built with React Native and Expo. This app provides a complete food ordering experience with both customer and admin functionalities.

## 📱 Features

### Customer Features
- **Menu Browsing**: Search and filter menu items by category
- **Shopping Cart**: Add items, apply promo codes, calculate totals
- **Order Tracking**: Real-time order status and history
- **User Authentication**: Profile management and preferences
- **Location Services**: GPS location and delivery address management
- **Favorites System**: Save favorite menu items
- **Multiple Payment Options**: Card and cash payment methods

### Admin Features
- **Dashboard**: Real-time business analytics and statistics
- **Order Management**: Update order status and track deliveries
- **Menu Management**: Add, edit, delete, and toggle item availability
- **Business Analytics**: Revenue tracking and order insights

## 🚀 Tech Stack

- **Framework**: React Native with Expo
- **Navigation**: React Navigation (Stack & Bottom Tabs)
- **State Management**: React Context API with useReducer
- **Storage**: AsyncStorage for offline data persistence
- **Location**: Expo Location API
- **Icons**: Expo Vector Icons (Ionicons)
- **Styling**: React Native StyleSheet

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/abbas-110786/Restaurant-Mobile-App.git
   cd Restaurant-Mobile-App
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Install additional dependencies**
   ```bash
   npx expo install react-native-web@~0.19.6 react-dom@18.2.0 @expo/webpack-config@^19.0.0
   ```

## 🏃‍♂️ Running the App

### Web Browser (Recommended for testing)
```bash
npm run web
```

### Mobile Device (Expo Go)
1. Install Expo Go on your phone
2. Run: `npm start`
3. Scan QR code with Expo Go

### Emulator
```bash
npm run android  # Android
npm run ios      # iOS (Mac only)
```

## 📱 App Structure

```
src/
├── screens/
│   ├── HomeScreen.js          # Welcome screen
│   ├── MenuScreen.js          # Menu browsing with search
│   ├── CartScreen.js          # Shopping cart and checkout
│   ├── OrdersScreen.js        # Order history and tracking
│   ├── ProfileScreen.js       # User profile and settings
│   ├── LocationScreen.js      # Address management
│   ├── GitHubScreen.js        # Project information
│   ├── AdminScreen.js         # Admin dashboard
│   ├── AdminOrdersScreen.js   # Order management
│   └── AdminMenuScreen.js     # Menu management
├── context/
│   ├── CartContext.js         # Shopping cart state
│   └── AuthContext.js         # User authentication
└── components/               # Reusable components
```

## 🔐 Admin Access

To access admin features:
1. Go to Profile tab
2. Login with email: `admin@restaurant.com`
3. Use any password (demo mode)
4. Access "Admin Dashboard" from profile menu

## 🎯 Key Features Implemented

### Customer Experience
- ✅ Intuitive menu browsing with categories
- ✅ Smart search functionality
- ✅ Favorites system with persistent storage
- ✅ Shopping cart with quantity management
- ✅ Promo code system (SAVE10, FREE5)
- ✅ Multiple delivery options
- ✅ Order tracking and history
- ✅ GPS location services
- ✅ User authentication and profiles

### Admin Panel
- ✅ Real-time business dashboard
- ✅ Order status management
- ✅ Menu CRUD operations
- ✅ Item availability toggle
- ✅ Business analytics
- ✅ Secure admin access

### Technical Features
- ✅ Offline data persistence
- ✅ Cross-platform compatibility
- ✅ Modern UI/UX design
- ✅ Error handling and validation
- ✅ Performance optimization

## 🛠️ Development

### Project Structure
The app follows a clean architecture with:
- **Context API** for state management
- **Component-based** architecture
- **Modular screen** organization
- **Reusable styling** patterns

### Key Dependencies
```json
{
  "expo": "~49.0.0",
  "react": "18.2.0",
  "react-native": "0.72.6",
  "@react-navigation/native": "^6.1.7",
  "@react-navigation/bottom-tabs": "^6.5.8",
  "@react-navigation/stack": "^6.3.17",
  "@react-native-async-storage/async-storage": "1.18.2",
  "expo-location": "~16.1.0"
}
```

## 📸 Screenshots

The app includes:
- Modern bottom tab navigation
- Clean, intuitive interface
- Professional admin dashboard
- Responsive design for all screen sizes

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Developer

**Abbas**
- GitHub: [@abbas-110786](https://github.com/abbas-110786)
- Repository: [Restaurant-Mobile-App](https://github.com/abbas-110786/Restaurant-Mobile-App)

## 🙏 Acknowledgments

- Built with React Native and Expo
- Icons by Expo Vector Icons
- Images from Unsplash
- Inspired by modern food delivery apps

---

Made with ❤️ using React Native