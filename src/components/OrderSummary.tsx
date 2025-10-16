import {
  ShoppingCart,
  Trash2,
  Plus,
  Minus,
  CreditCard,
  Wallet,
} from "lucide-react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Separator } from "./ui/separator";
import { useOrderContext } from "@/context/OrderContext";
import { useState } from "react";
import qrisLogo from "@/assets/qris-logo.png";

export const OrderSummary = ({
  onCheckout,
}: {
  onCheckout: (paymentMethod: string) => void;
}) => {
  const { currentOrder, updateQuantity, removeFromOrder, getTotalAmount } =
    useOrderContext();
  const [paymentMethod, setPaymentMethod] = useState("cash");

  if (currentOrder.length === 0) {
    return (
      <Card className="p-4 sm:p-6">
        <div className="flex flex-col items-center justify-center py-6 sm:py-8 text-center">
          <ShoppingCart className="h-12 w-12 sm:h-16 sm:w-16 text-muted-foreground mb-4" />
          <p className="text-sm sm:text-base text-muted-foreground">
            No items in order
          </p>
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-4 sm:p-6 text-sm sm:text-base">
      <h3 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4 flex items-center gap-2">
        <ShoppingCart className="h-4 w-4 sm:h-5 sm:w-5" />
        Current Order
      </h3>

      <div
        className="space-y-3 sm:space-y-4 mb-3 sm:mb-4 overflow-y-auto
             max-h-[70px] sm:max-h-full"
      >
        {currentOrder.map((item) => (
          <div
            key={item.menuItemId}
            className="flex items-center gap-2 sm:gap-3"
          >
            <div className="flex-1">
              <p className="font-medium text-xs sm:text-sm">{item.name}</p>
              <p className="text-[11px] sm:text-sm text-muted-foreground">
                Rp {item.price.toLocaleString("id-ID")}
              </p>
            </div>
            <div className="flex items-center gap-1 sm:gap-2">
              <Button
                variant="outline"
                size="icon"
                className="h-7 w-7 sm:h-8 sm:w-8"
                onClick={() =>
                  updateQuantity(item.menuItemId, item.quantity - 1)
                }
              >
                <Minus className="h-3 w-3 sm:h-4 sm:w-4" />
              </Button>
              <span className="w-6 sm:w-8 text-center font-medium text-xs sm:text-base">
                {item.quantity}
              </span>
              <Button
                variant="outline"
                size="icon"
                className="h-7 w-7 sm:h-8 sm:w-8"
                onClick={() =>
                  updateQuantity(item.menuItemId, item.quantity + 1)
                }
              >
                <Plus className="h-3 w-3 sm:h-4 sm:w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7 sm:h-8 sm:w-8"
                onClick={() => removeFromOrder(item.menuItemId)}
              >
                <Trash2 className="h-3 w-3 sm:h-4 sm:w-4 text-destructive" />
              </Button>
            </div>
          </div>
        ))}
      </div>

      <Separator className="my-3 sm:my-4" />

      {/* 💳 Payment Selection */}
      <div className="mb-3 sm:mb-4 space-y-2">
        <h4 className="font-semibold text-xs sm:text-sm text-muted-foreground">
          Payment Method
        </h4>
        <div className="grid grid-cols-3 gap-1 sm:gap-2">
          <Button
            variant={paymentMethod === "cash" ? "default" : "outline"}
            size="sm"
            onClick={() => setPaymentMethod("cash")}
          >
            <Wallet className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" /> Cash
          </Button>
          <Button
            variant={paymentMethod === "debit" ? "default" : "outline"}
            size="sm"
            onClick={() => setPaymentMethod("debit")}
          >
            <CreditCard className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" /> Debit
          </Button>
          <Button
            variant={paymentMethod === "qris" ? "default" : "outline"}
            size="sm"
            onClick={() => setPaymentMethod("qris")}
          >
            <img
              src={qrisLogo}
              alt="QRIS"
              className="h-4 sm:h-5 w-auto mr-1 sm:mr-2"
            />
            QRIS
          </Button>
        </div>
      </div>

      <Separator className="my-3 sm:my-4" />

      <div className="space-y-1 sm:space-y-2 ">
        <div className="flex justify-between text-sm sm:text-lg font-semibold">
          <span>Total</span>
          <span className="text-primary">
            Rp {getTotalAmount().toLocaleString("id-ID")}
          </span>
        </div>
      </div>

      <Button
        className="w-full text-sm sm:text-base"
        size="sm"
        onClick={() => onCheckout(paymentMethod)}
      >
        Complete Order
      </Button>
    </Card>
  );
};
