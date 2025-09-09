export default function Contact() {
return (
<div>
<h1 className="text-3xl font-bold mb-4">Contact Us</h1>
<p className="mb-6 text-gray-600">This is a static contact page — replace with your form or API handling as needed.</p>


<div className="p-6 bg-white rounded-2xl shadow max-w-md">
<p className="mb-3">Email: <a href="mailto:hello@example.com" className="text-indigo-600">hello@example.com</a></p>
<p>Phone: <strong>+91 98765 43210</strong></p>
</div>
</div>
)
}