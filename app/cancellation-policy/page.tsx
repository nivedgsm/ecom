import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function CancellationPolicyPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">Cancellation Policy</h1>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Order Cancellation</CardTitle>
          </CardHeader>
          <CardContent className="text-gray-700">
            <p>
              We understand that circumstances change and you may need to cancel your order. At TeeShop,
              we strive to provide flexible cancellation options while ensuring efficient order processing
              and delivery.
            </p>
          </CardContent>
        </Card>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle>When Can I Cancel?</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-gray-700">
            <p>
              You can cancel your order at different stages, but the process varies:
            </p>
            <div className="space-y-4">
              <div className="border-l-4 border-green-500 pl-4">
                <h4 className="font-semibold mb-2">Before Order Processing (0-2 hours after order)</h4>
                <p>
                  Full cancellation is available with no charges. Your payment will be fully refunded
                  to your original payment method within 5-7 business days.
                </p>
              </div>
              <div className="border-l-4 border-yellow-500 pl-4">
                <h4 className="font-semibold mb-2">During Processing (2-24 hours after order)</h4>
                <p>
                  Cancellation is possible but depends on whether the item has been packed. Contact us
                  immediately and we will do our best to cancel your order before shipping.
                </p>
              </div>
              <div className="border-l-4 border-red-500 pl-4">
                <h4 className="font-semibold mb-2">After Shipping (24+ hours after order)</h4>
                <p>
                  Once shipped, the order cannot be cancelled. However, you can refuse delivery or
                  return the item using our return policy once received.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle>How to Cancel Your Order</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-gray-700">
            <p>To cancel your order, follow these steps:</p>
            <ol className="list-decimal pl-6 space-y-2">
              <li>Contact our customer service team immediately via email at cancel@teeshop.com or
                  call +91 1234567890</li>
              <li>Provide your order number (found in your order confirmation email)</li>
              <li>Specify the reason for cancellation</li>
              <li>Our team will confirm whether the cancellation is possible</li>
              <li>If approved, you will receive a cancellation confirmation email</li>
            </ol>
            <p className="mt-4 font-semibold">
              Note: The sooner you contact us, the better chance we have of cancelling your order
              before it ships.
            </p>
          </CardContent>
        </Card>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Cancellation by TeeShop</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-gray-700">
            <p>
              We reserve the right to cancel orders in the following situations:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Product is out of stock or discontinued</li>
              <li>Pricing or product description errors on our website</li>
              <li>Payment authorization failure</li>
              <li>Delivery address is outside our service area</li>
              <li>Suspected fraudulent transaction</li>
              <li>Force majeure events (natural disasters, strikes, etc.)</li>
            </ul>
            <p className="mt-4">
              If we cancel your order, we will notify you immediately via email and provide a full
              refund within 5-7 business days.
            </p>
          </CardContent>
        </Card>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Refund for Cancelled Orders</CardTitle>
          </CardHeader>
          <CardContent className="text-gray-700">
            <p className="mb-4">
              When your order is successfully cancelled, the refund process is as follows:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>Credit/Debit Cards:</strong> Refund processed within 5-7 business days
              </li>
              <li>
                <strong>UPI/Digital Wallets:</strong> Refund processed within 3-5 business days
              </li>
              <li>
                <strong>Cash on Delivery:</strong> No payment was made, so no refund is necessary
              </li>
            </ul>
            <p className="mt-4">
              Please note that the time for the refund to reflect in your account may vary depending
              on your bank or payment provider.
            </p>
          </CardContent>
        </Card>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Partial Cancellations</CardTitle>
          </CardHeader>
          <CardContent className="text-gray-700">
            <p>
              If your order contains multiple items and you wish to cancel only some of them, please
              contact our customer service team. Partial cancellations may be possible if the items
              have not yet been packed.
            </p>
          </CardContent>
        </Card>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Pre-Orders and Custom Items</CardTitle>
          </CardHeader>
          <CardContent className="text-gray-700">
            <p className="mb-4">
              Special cancellation terms apply to:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>Pre-Orders:</strong> Can be cancelled until the item is in stock and ready
                to ship
              </li>
              <li>
                <strong>Custom/Personalized Items:</strong> Cannot be cancelled once production has
                started
              </li>
            </ul>
          </CardContent>
        </Card>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Failed Delivery and Cancellation</CardTitle>
          </CardHeader>
          <CardContent className="text-gray-700">
            <p className="mb-4">
              If delivery fails due to the following reasons, the order will be automatically cancelled:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Incorrect or incomplete address provided</li>
              <li>Customer not available after 3 delivery attempts</li>
              <li>Customer refuses to accept the delivery</li>
            </ul>
            <p className="mt-4">
              In such cases, the order amount will be refunded minus any shipping charges already
              incurred.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Contact Us</CardTitle>
          </CardHeader>
          <CardContent className="text-gray-700">
            <p className="mb-4">
              For cancellation requests or questions about our cancellation policy:
            </p>
            <p>
              Email: cancel@teeshop.com<br />
              Phone: +91 1234567890<br />
              Hours: Monday-Saturday, 9:00 AM - 6:00 PM IST
            </p>
            <p className="mt-4 font-semibold text-blue-600">
              For urgent cancellations, please call us directly for the fastest response.
            </p>
          </CardContent>
        </Card>

        <p className="text-sm text-gray-600 mt-8 text-center">
          Last updated: {new Date().toLocaleDateString()}
        </p>
      </div>
    </div>
  );
}
