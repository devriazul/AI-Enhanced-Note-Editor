<?php

namespace App\Services;

class NoteStatistics
{
    private $notes;

    public function __construct(array $notes)
    {
        $this->notes = $notes;
    }

    public function getTotalNotes(): int
    {
        return count($this->notes);
    }

    public function getTotalWords(): int
    {
        $totalWords = 0;
        foreach ($this->notes as $note) {
            $totalWords += str_word_count($note->content);
        }
        return $totalWords;
    }

    public function getAverageWordsPerNote(): float
    {
        if ($this->getTotalNotes() === 0) {
            return 0;
        }
        return round($this->getTotalWords() / $this->getTotalNotes(), 2);
    }

    public function getMostUsedTags(): array
    {
        $tagCounts = [];
        foreach ($this->notes as $note) {
            if ($note->tags) {
                foreach ($note->tags as $tag) {
                    if (!isset($tagCounts[$tag])) {
                        $tagCounts[$tag] = 0;
                    }
                    $tagCounts[$tag]++;
                }
            }
        }
        arsort($tagCounts);
        return array_slice($tagCounts, 0, 5, true);
    }

    public function getStatistics(): array
    {
        return [
            'total_notes' => $this->getTotalNotes(),
            'total_words' => $this->getTotalWords(),
            'average_words_per_note' => $this->getAverageWordsPerNote(),
            'most_used_tags' => $this->getMostUsedTags(),
        ];
    }
} 