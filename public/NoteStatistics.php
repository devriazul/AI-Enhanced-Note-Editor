<?php

class NoteStatistics {
    private $notes;
    private $totalWords = 0;
    private $totalTags = 0;
    private $averageWordsPerNote = 0;
    private $mostUsedTags = [];

    public function __construct(array $notes) {
        $this->notes = $notes;
        $this->calculateStatistics();
    }

    private function calculateStatistics() {
        $tagCounts = [];
        
        foreach ($this->notes as $note) {
            // Count words in content
            $words = str_word_count(strip_tags($note['content']));
            $this->totalWords += $words;
            
            // Count tags
            if (!empty($note['tags'])) {
                $tags = is_array($note['tags']) ? $note['tags'] : json_decode($note['tags'], true);
                if ($tags) {
                    $this->totalTags += count($tags);
                    foreach ($tags as $tag) {
                        $tagCounts[$tag] = ($tagCounts[$tag] ?? 0) + 1;
                    }
                }
            }
        }
        
        // Calculate averages
        $noteCount = count($this->notes);
        $this->averageWordsPerNote = $noteCount > 0 ? round($this->totalWords / $noteCount, 2) : 0;
        
        // Get most used tags
        arsort($tagCounts);
        $this->mostUsedTags = array_slice($tagCounts, 0, 5, true);
    }

    public function getStatistics() {
        return [
            'total_notes' => count($this->notes),
            'total_words' => $this->totalWords,
            'total_tags' => $this->totalTags,
            'average_words_per_note' => $this->averageWordsPerNote,
            'most_used_tags' => $this->mostUsedTags
        ];
    }
} 