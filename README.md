# FinSight - Personal Finance Management Dashboard

A modern, feature-rich personal finance management application built with React and Vite. FinSight helps you track your income, expenses, and financial insights with an intuitive and responsive interface.

## 🎯 Features

### 📊 Dashboard
- **Summary Cards**: View your key financial metrics at a glance
  - Total Balance with trend indicators
  - Monthly Income tracking
  - Expense monitoring
  - Savings overview
- **Interactive Charts**: Visualize your financial data
  - Line chart showing balance trends over time
  - Donut chart for expense breakdown by category
- **Recent Transactions**: Quick view of your latest financial activities

### 📈 Analytics Page
- **Balance Trend Chart**: Line graph showing your balance progression
- **Income vs Expenses Chart**: Comparative bar chart for monthly analysis
- **Category Breakdown**: Donut chart displaying top spending categories
- **Advanced Data Visualization**: Interactive charts with Chart.js integration

### 💳 Transactions Management
- **Complete Transaction List**: Browse all your financial transactions
- **Pagination Support**: Navigate through transactions easily
- **Transaction Details**: View date, description, category, type, and amount
- **Category Organization**: Transactions grouped by categories
  - Food & Dining
  - Transport
  - Shopping
  - Utilities
  - Entertainment
  - And more...

### 💡 Insights Page
- **Calendar Heatmap**: Visualize spending intensity over 30 days
- **Color-coded Analysis**: 
  - Red for high-spending days
  - Purple for moderate spending
  - Blue for light spending
- **Spending Analytics**: Comprehensive financial metrics
- **Trend Analysis**: Identify spending patterns

### ⚙️ Settings & Customization
- **Theme Toggle**: Switch between Dark and Light modes
- **Currency Support**: Multiple currency options
  - INR (Indian Rupees)
  - USD (US Dollars)
  - EUR (Euros)
  - GBP (British Pounds)
- **Data Export**:
  - Export transactions to CSV format
  - Export transactions to JSON format
- **Data Import**:
  - Import transactions from CSV files
  - Import transactions from JSON files
- **Data Validation**: Smart import checking for data integrity

### 🔐 Authentication
- **Secure Login System**: Role-based access control
- **Multiple User Accounts**:
  - Admin: Full access and control
  - Viewer: Limited read-only access
- **Session Management**: Persistent login using localStorage

### 🎨 User Interface
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Glass Morphism Design**: Modern UI with frosted glass effects
- **Dark & Light Themes**: Adaptive theming based on preference
- **Smooth Animations**: Enhanced user experience with transitions
- **Accessibility**: Color-coded indicators and intuitive navigation

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Fintech-website
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to the URL shown in your terminal

## 📖 How to Use

### Login to the Application
1. When you first open the app, you'll see the login screen
2. Use one of these credentials to access the app:
   - **Admin Account**: 
     - Email: `admin@finsight.app` or `rahul@finsight.app`
     - Password: admin123
   - **Viewer Account**:
     - Email: `viewer@finsight.app`
     - Password: viewer123

### Navigating the App

**Dashboard** - Your financial overview
- View summary cards showing your balance, income, expenses, and savings
- Check interactive charts for visual insights
- See recent transactions at a glance
- Read personalized financial insights

**Analytics** - Deep dive into your finances
- Analyze balance trends over months
- Compare income vs expenses with bar charts
- Understand your spending categories with donut charts
- Identify financial patterns

**Transactions** - Manage all your records
- Browse your complete transaction history
- Use pagination to navigate through transactions
- See detailed information for each transaction
- Search through your transaction records

**Insights** - Get intelligent recommendations
- View your spending heatmap calendar
- Identify high-spending and low-spending days
- Discover spending patterns and trends
- Get personalized financial recommendations

**Settings** - Customize your experience
- Toggle between Dark and Light themes
- Select your preferred currency (INR, USD, EUR, GBP)
- Export your data as CSV or JSON for backup
- Import transaction data from CSV or JSON files
- View your current user profile and role

### Key Actions

**Theme Toggle**
- Click the theme icon in settings to switch between dark and light modes
- Your preference is saved automatically

**Currency Selection**
- Go to Settings
- Select your preferred currency
- All amounts will be automatically converted using real exchange rates

**Export Data**
- Navigate to Settings
- Click "Export as CSV" to download transaction data in spreadsheet format
- Click "Export as JSON" to download raw data
- Files are automatically named with timestamp

**Import Data**
- Go to Settings
- Choose CSV or JSON file from your computer
- System validates the data before importing
- Get feedback on successful imports

## 🛠️ Technology Stack

- **Frontend Framework**: React 19.2
- **Build Tool**: Vite 8.0
- **Routing**: React Router DOM 7.14
- **Charts**: Chart.js 4.5 with React-ChartJS-2
- **UI Icons**: Lucide React 1.7
- **Data Export/Import**: XLSX 0.18
- **Styling**: CSS3 with CSS Variables
- **Linting**: ESLint 9.39

## 📁 Project Structure

```
src/
├── components/          # Reusable React components
│   ├── Charts.jsx      # Data visualization components
│   ├── Header.jsx      # Page header component
│   ├── InsightsPanel.jsx # Financial insights display
│   ├── LoginScreen.jsx # Authentication component
│   ├── Sidebar.jsx     # Navigation sidebar
│   ├── SummaryCards.jsx # Financial summary cards
│   └── Transactions.jsx # Transaction list component
├── pages/              # Page-level components
│   ├── Dashboard.jsx   # Dashboard page
│   ├── Analytics.jsx   # Analytics page
│   ├── TransactionsPage.jsx # Full transactions view
│   ├── InsightsPage.jsx # Insights page
│   └── Settings.jsx    # Settings page
├── context/            # React context for state management
│   └── AppContext.jsx  # Global app state
├── data/               # Mock data
│   └── mockData.js     # Sample transaction data
├── App.jsx             # Main app component with routing
└── main.jsx            # Application entry point
```

## 🔧 Available Scripts

```bash
# Start development server with hot module replacement
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run ESLint to check code quality
npm lint
```

## 🎨 Customization

### Changing Mock Data
Edit `src/data/mockData.js` to customize:
- Initial account balance
- Sample transactions
- Categories and amounts

### Modifying Themes
Update CSS variables in `src/index.css` and `src/App.css` to:
- Change color schemes
- Adjust spacing and sizing
- Modify animations

### Adding New Pages
1. Create a new file in `src/pages/`
2. Add the route in `App.jsx`
3. Add navigation link in `Sidebar.jsx`

## 💾 Data Persistence

- All transactions are automatically saved to localStorage
- Your theme preference is persisted
- User login information is stored securely
- Currency selection is remembered

## 🔒 Security Notes

- This is a demo application with mock authentication
- For production use, implement proper backend authentication
- Use secure API endpoints for data transactions
- Never store sensitive information in localStorage for production apps

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🐛 Troubleshooting

**Transactions not appearing?**
- Check localStorage in browser DevTools
- Clear browser cache and reload

**Charts not rendering?**
- Ensure Chart.js is properly installed
- Check browser console for errors

**Import fails?**
- Verify CSV/JSON file format matches expected structure
- Check file size (should be reasonable)

**Theme not changing?**
- Clear cache and hard refresh (Ctrl+Shift+R or Cmd+Shift+R)
- Check browser localStorage permissions

## 📝 License

This project is open source and available for personal and commercial use.

## 👨‍💻 Development

This application is built with modern web technologies and best practices:
- Component-based architecture for reusability
- Context API for state management
- Responsive design using CSS Grid and Flexbox
- ESLint for code quality assurance

## 🤝 Contributing

Feel free to fork, modify, and improve this application. It's a great template for learning modern React patterns and building financial dashboards.

## 📧 Support

For issues, questions, or suggestions, please create an issue in the repository.

---

**FinSight** - Take Control of Your Finances Today! 💰
