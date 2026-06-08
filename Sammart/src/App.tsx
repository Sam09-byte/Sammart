import { Switch, Route, Router } from "wouter";
import { useHashLocation } from "wouter/use-hash-location";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { CartProvider } from "@/context/CartContext";
import { AuthProvider } from "@/context/AuthContext";
import { NotifyMeProvider } from "@/context/NotifyMeContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import LoginModal from "@/components/LoginModal";
import NotifyMeModal from "@/components/NotifyMeModal";
import Home from "@/pages/Home";
import Search from "@/pages/Search";
import Orders from "@/pages/Orders";
import Checkout from "@/pages/Checkout";
import Profile from "@/pages/Profile";
import Deals from "@/pages/Deals";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient();

function AppRouter() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />
      <LoginModal />
      <NotifyMeModal />
      <div className="flex-1">
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/search" component={Search} />
          <Route path="/orders" component={Orders} />
          <Route path="/checkout" component={Checkout} />
          <Route path="/profile" component={Profile} />
          <Route path="/deals" component={Deals} />
          <Route component={NotFound} />
        </Switch>
      </div>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <AuthProvider>
          <CartProvider>
            <NotifyMeProvider>
              <Router hook={useHashLocation}>
                <AppRouter />
              </Router>
            </NotifyMeProvider>
          </CartProvider>
        </AuthProvider>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
