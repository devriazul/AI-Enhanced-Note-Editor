import { Head } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Link } from '@inertiajs/react';
import { PlusIcon, DocumentTextIcon, TagIcon } from '@heroicons/react/24/outline';

export default function Index({ auth, notes, statistics }) {
    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">My Notes</h2>}
        >
            <Head title="My Notes" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg mb-6">
                        <div className="p-6 text-gray-900">
                            <h3 className="text-lg font-semibold mb-4">Statistics</h3>
                            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                                <div className="bg-gray-50 p-4 rounded-lg">
                                    <div className="flex items-center">
                                        <DocumentTextIcon className="h-6 w-6 text-gray-600 mr-2" />
                                        <div>
                                            <p className="text-sm text-gray-600">Total Notes</p>
                                            <p className="text-2xl font-semibold">{statistics.total_notes}</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="bg-gray-50 p-4 rounded-lg">
                                    <div className="flex items-center">
                                        <DocumentTextIcon className="h-6 w-6 text-gray-600 mr-2" />
                                        <div>
                                            <p className="text-sm text-gray-600">Total Words</p>
                                            <p className="text-2xl font-semibold">{statistics.total_words}</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="bg-gray-50 p-4 rounded-lg">
                                    <div className="flex items-center">
                                        <DocumentTextIcon className="h-6 w-6 text-gray-600 mr-2" />
                                        <div>
                                            <p className="text-sm text-gray-600">Avg. Words/Note</p>
                                            <p className="text-2xl font-semibold">{statistics.average_words_per_note}</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="bg-gray-50 p-4 rounded-lg">
                                    <div className="flex items-center">
                                        <TagIcon className="h-6 w-6 text-gray-600 mr-2" />
                                        <div>
                                            <p className="text-sm text-gray-600">Top Tags</p>
                                            <div className="flex flex-wrap gap-1 mt-1">
                                                {Object.entries(statistics.most_used_tags).map(([tag, count]) => (
                                                    <span
                                                        key={tag}
                                                        className="px-2 py-1 bg-gray-200 text-gray-700 text-xs rounded"
                                                    >
                                                        {tag} ({count})
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg">
                        <div className="p-6 text-gray-900">
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="text-lg font-semibold">Your Notes</h3>
                                <Link
                                    href={route('notes.create')}
                                    className="inline-flex items-center px-4 py-2 bg-gray-800 border border-transparent rounded-md font-semibold text-xs text-white uppercase tracking-widest hover:bg-gray-700"
                                >
                                    <PlusIcon className="h-4 w-4 mr-2" />
                                    New Note
                                </Link>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                {notes.map((note) => (
                                    <Link
                                        key={note.id}
                                        href={route('notes.show', note.id)}
                                        className="block p-6 bg-white border rounded-lg shadow hover:bg-gray-50"
                                    >
                                        <h4 className="text-lg font-semibold mb-2">{note.title}</h4>
                                        <p className="text-gray-600 line-clamp-3">{note.content}</p>
                                        {note.tags && note.tags.length > 0 && (
                                            <div className="mt-4 flex flex-wrap gap-2">
                                                {note.tags.map((tag, index) => (
                                                    <span
                                                        key={index}
                                                        className="px-2 py-1 bg-gray-100 text-gray-600 text-sm rounded"
                                                    >
                                                        {tag}
                                                    </span>
                                                ))}
                                            </div>
                                        )}
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
} 