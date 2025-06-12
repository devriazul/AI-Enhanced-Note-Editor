import { Head, Link, useForm } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import PrimaryButton from '@/Components/PrimaryButton';
import { useState } from 'react';
import { SparklesIcon } from '@heroicons/react/24/outline';

export default function Show({ auth, note }) {
    const [isGeneratingTags, setIsGeneratingTags] = useState(false);
    const { delete: destroy, post } = useForm();

    const handleDelete = () => {
        if (confirm('Are you sure you want to delete this note?')) {
            destroy(route('notes.destroy', note.id));
        }
    };

    const generateTags = () => {
        setIsGeneratingTags(true);
        post(route('notes.generate-tags', note.id), {}, {
            preserveScroll: true,
            onSuccess: () => {
                setIsGeneratingTags(false);
            },
            onError: () => {
                setIsGeneratingTags(false);
                alert('Failed to generate tags. Please try again.');
            },
        });
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">View Note</h2>}
        >
            <Head title="View Note" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg">
                        <div className="p-6 text-gray-900">
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="text-2xl font-bold">{note.title}</h3>
                                <div className="flex space-x-4">
                                    <button
                                        onClick={generateTags}
                                        disabled={isGeneratingTags}
                                        className="inline-flex items-center px-4 py-2 bg-indigo-600 border border-transparent rounded-md font-semibold text-xs text-white uppercase tracking-widest hover:bg-indigo-700 disabled:opacity-50"
                                    >
                                        <SparklesIcon className="h-4 w-4 mr-2" />
                                        {isGeneratingTags ? 'Generating...' : 'Generate Tags'}
                                    </button>
                                    <Link
                                        href={route('notes.edit', note.id)}
                                        className="inline-flex items-center px-4 py-2 bg-gray-800 border border-transparent rounded-md font-semibold text-xs text-white uppercase tracking-widest hover:bg-gray-700"
                                    >
                                        Edit
                                    </Link>
                                    <button
                                        onClick={handleDelete}
                                        className="inline-flex items-center px-4 py-2 bg-red-600 border border-transparent rounded-md font-semibold text-xs text-white uppercase tracking-widest hover:bg-red-700"
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>

                            <div className="prose max-w-none">
                                <p className="whitespace-pre-wrap">{note.content}</p>
                            </div>

                            {note.tags && note.tags.length > 0 && (
                                <div className="mt-8">
                                    <h4 className="text-lg font-semibold mb-2">Tags</h4>
                                    <div className="flex flex-wrap gap-2">
                                        {note.tags.map((tag, index) => (
                                            <span
                                                key={index}
                                                className="px-3 py-1 bg-indigo-100 text-indigo-800 text-sm rounded-full"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
} 