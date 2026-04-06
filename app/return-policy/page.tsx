import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function ReturnPolicyPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">Return Policy</h1>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle>7-Day Return Policy</CardTitle>
          </CardHeader>
          <CardContent className="text-gray-700">
            <p>
              We want you to be completely satisfied with your purchase. If you are not entirely
              satisfied, you may return your item within 7 days of receiving it for a full refund
              or exchange.
            </p>
          </CardContent>
        </Card>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Eligibility for Returns</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-gray-700">
            <p>To be eligible for a return, your item must meet the following conditions:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Item must be unused and in the same condition that you received it</li>
              <li>Item must be in its original packaging</li>
              <li>Tags must still be attached</li>
              <li>Return must be initiated within 7 days of delivery</li>
              <li>You must provide proof of purchase (order confirmation email)</li>
            </ul>
            <p className="mt-4">
              <strong>Note:</strong> Certain items cannot be returned for hygiene reasons, including
              undergarments and swimwear that have been worn or had tags removed.
            </p>
          </CardContent>
        </Card>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle>How to Return an Item</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-gray-700">
            <p>To initiate a return, please follow these steps:</p>
            <ol className="list-decimal pl-6 space-y-2">
              <li>Contact our customer service team at returns@teeshop.com with your order number</li>
              <li>Wait for our team to provide you with a return authorization and shipping instructions</li>
              <li>Carefully pack the item in its original packaging</li>
              <li>Ship the item to the address provided by our customer service team</li>
              <li>Keep your shipping receipt as proof of return</li>
            </ol>
            <p className="mt-4 font-semibold">
              Important: Do not send your item back without first contacting us for authorization.
            </p>
          </CardContent>
        </Card>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Return Shipping Costs</CardTitle>
          </CardHeader>
          <CardContent className="text-gray-700">
            <p className="mb-4">
              Return shipping costs depend on the reason for the return:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>Defective or Wrong Item:</strong> We will cover all return shipping costs
                and send you a prepaid return label
              </li>
              <li>
                <strong>Change of Mind:</strong> You are responsible for return shipping costs
              </li>
              <li>
                <strong>Exchange:</strong> We will cover shipping costs for sending you the replacement item
              </li>
            </ul>
          </CardContent>
        </Card>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Processing Your Return</CardTitle>
          </CardHeader>
          <CardContent className="text-gray-700">
            <p className="mb-4">
              Once we receive your returned item, our team will inspect it and process your return:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>We will send you an email confirmation once we have received your item</li>
              <li>Inspection of the returned item takes 2-3 business days</li>
              <li>If approved, your refund will be processed within 5-7 business days</li>
              <li>The refund will be credited to your original payment method</li>
            </ul>
          </CardContent>
        </Card>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Exchanges</CardTitle>
          </CardHeader>
          <CardContent className="text-gray-700">
            <p>
              If you need to exchange an item for a different size or color, please contact our
              customer service team. We will arrange for the exchange and cover shipping costs for
              sending you the new item. Note that exchanges are subject to product availability.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Contact Us</CardTitle>
          </CardHeader>
          <CardContent className="text-gray-700">
            <p className="mb-4">
              If you have any questions about our return policy, please contact us:
            </p>
            <p>
              Email: returns@teeshop.com<br />
              Phone: +91 1234567890<br />
              Hours: Monday-Saturday, 9:00 AM - 6:00 PM IST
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
