export default function Portfolio() {
return (
<section className="bg-white p-6 rounded-xl shadow">
<h2 className="text-2xl font-bold mb-3">Portfolio / Projects</h2>
<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
<div className="p-4 border rounded-xl">
<h3 className="font-semibold">Project 1</h3>
<p className="text-gray-600 text-sm">React website project...</p>
</div>
<div className="p-4 border rounded-xl">
<h3 className="font-semibold">Project 2</h3>
<p className="text-gray-600 text-sm">Portfolio design...</p>
</div>
</div>
</section>
);
}