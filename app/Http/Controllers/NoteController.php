<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Note;
use Inertia\Inertia;
use OpenAI\Laravel\Facades\OpenAI;
use App\Services\NoteStatistics;

class NoteController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $notes = auth()->user()->notes()->latest()->get();
        $statistics = new NoteStatistics($notes->all());
        
        return Inertia::render('Notes/Index', [
            'notes' => $notes,
            'statistics' => $statistics->getStatistics()
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('Notes/Create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'content' => 'required|string',
        ]);

        $note = auth()->user()->notes()->create($validated);

        return redirect()->route('notes.show', $note);
    }

    /**
     * Display the specified resource.
     */
    public function show(Note $note)
    {
        $this->authorize('view', $note);
        return Inertia::render('Notes/Show', [
            'note' => $note
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Note $note)
    {
        $this->authorize('update', $note);
        return Inertia::render('Notes/Edit', [
            'note' => $note
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Note $note)
    {
        $this->authorize('update', $note);

        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'content' => 'required|string',
        ]);

        $note->update($validated);

        return redirect()->route('notes.show', $note);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Note $note)
    {
        $this->authorize('delete', $note);
        $note->delete();
        return redirect()->route('notes.index');
    }

    public function generateTags(Request $request, Note $note)
    {
        $this->authorize('update', $note);

        try {
            $response = OpenAI::chat()->create([
                'model' => 'gpt-3.5-turbo',
                'messages' => [
                    [
                        'role' => 'system',
                        'content' => 'You are a helpful assistant that generates relevant tags for notes. Generate 3-5 tags that best describe the content. Return only the tags separated by commas, no additional text.'
                    ],
                    [
                        'role' => 'user',
                        'content' => "Generate tags for this note:\nTitle: {$note->title}\nContent: {$note->content}"
                    ]
                ],
                'temperature' => 0.7,
            ]);

            $content = $response->choices[0]->message->content;
            $tags = array_map('trim', explode(',', $content));
            $tags = array_filter($tags); // Remove empty tags

            $note->update(['tags' => $tags]);

            if ($request->wantsJson()) {
                return response()->json(['tags' => $tags]);
            }

            return back()->with('success', 'Tags generated successfully');
        } catch (\Exception $e) {
            \Log::error('OpenAI API Error: ' . $e->getMessage());
            
            if ($request->wantsJson()) {
                return response()->json(['error' => 'Failed to generate tags. Please try again.'], 500);
            }

            return back()->with('error', 'Failed to generate tags. Please try again.');
        }
    }
}
