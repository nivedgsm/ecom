import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function RefundPolicyPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">Refund Policy</h1>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Our Refund Guarantee</CardTitle>
          </CardHeader>
          <CardContent className="text-gray-700">
            <p>
              At TeeShop, customer satisfaction is our top priority. We offer a hassle-free refund
              policy to ensure you can shop with confidence. If you are not satisfied with your
              purchase, we will provide a full refund within 7 days of delivery.
            </p>
          </CardContent>
        </Card>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Refund Eligibility</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-gray-700">
            <p>You are eligible for a refund if:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>You received a defective or damaged product</li>
              <li>You received the wrong item</li>
              <li>The product does not match the description on our website</li>
              <li>You are not satisfied with your purchase and return it within 7 days</li>
              <li>The product has not been used or worn (except to try it on)</li>
              <li>All original tags and packaging are intact</li>
            </ul>
          </CardContent>
        </Card>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Refund Process</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-gray-700">
            <p>Follow these steps to request a refund:</p>
            <ol className="list-decimal pl-6 space-y-2">
              <li>Contact our customer service team at refunds@teeshop.com with your order number
                  and reason for refund</li>
              <li>Our team will review your request and provide return instructions</li>
              <li>Ship the item back to us following the provided instructions</li>
              <li>Once we receive and inspect your item, we will process your refund</li>
              <li>You will receive a confirmation email when your refund has been processed</li>
            </ol>
          </CardContent>
        </Card>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Refund Timeline</CardTitle>
          </CardHeader>
          <CardContent className="text-gray-700">
            <p className="mb-4">
              The refund process follows this timeline:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>Inspection:</strong> 2-3 business days after we receive your returned item
              </li>
              <li>
                <strong>Processing:</strong> 5-7 business days after inspection is complete
              </li>
              <li>
                <strong>Credit to Account:</strong> 5-10 business days depending on your bank or
                payment provider
              </li>
            </ul>
            <p className="mt-4">
              Total refund time: Approximately 12-20 business days from when you ship the item back to us.
            </p>
          </CardContent>
        </Card>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Refund Method</CardTitle>
          </CardHeader>
          <CardContent className="text-gray-700">
            <p className="mb-4">
              Refunds will be issued to your original payment method:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>Credit/Debit Card:</strong> Refund will be credited back to the card used
                for purchase
              </li>
              <li>
                <strong>UPI/Digital Wallets:</strong> Refund will be credited to the same account
              </li>
              <li>
                <strong>Cash on Delivery:</strong> Refund will be processed via bank transfer
                (you will need to provide bank details)
              </li>
            </ul>
          </CardContent>
        </Card>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Partial Refunds</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-gray-700">
            <p>
              In some cases, only partial refunds may be granted:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Items with obvious signs of use or wear</li>
              <li>Items returned more than 7 days after delivery</li>
              <li>Items not in their original condition, damaged, or missing parts</li>
              <li>Items returned without all original packaging and tags</li>
            </ul>
            <p className="mt-4">
              We will notify you of the partial refund amount and reason before processing.
            </p>
          </CardContent>
        </Card>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Non-Refundable Items</CardTitle>
          </CardHeader>
          <CardContent className="text-gray-700">
            <p className="mb-4">
              The following items cannot be refunded:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Gift cards or store credit</li>
              <li>Downloadable digital products</li>
              <li>Items marked as final sale or clearance</li>
              <li>Personalized or custom-made items</li>
            </ul>
          </CardContent>
        </Card>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Shipping Costs</CardTitle>
          </CardHeader>
          <CardContent className="text-gray-700">
            <p className="mb-4">
              Shipping costs are handled as follows:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Original shipping charges are non-refundable (unless the return is due to our error)</li>
              <li>Return shipping costs are the customer responsibility unless the item is defective
                  or we sent the wrong item</li>
              <li>We provide prepaid return labels for defective items or our errors</li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Contact Us</CardTitle>
          </CardHeader>
          <CardContent className="text-gray-700">
            <p className="mb-4">
              For questions about refunds or to initiate a refund request:
            </p>
            <p>
              Email: refunds@teeshop.com<br />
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
