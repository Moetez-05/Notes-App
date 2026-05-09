<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Note;

class NoteController extends Controller
{
    public function index(Request $request)
    {
        //chyaffichy notes hasseb ordre de periority
        return $request->user()->notes()
            ->orderByRaw("
                CASE 
                    WHEN priority = 'Haute' THEN 1
                    WHEN priority = 'Moyenne' THEN 2
                    WHEN priority = 'Basse' THEN 3
                END
            ")
            ->latest()//trie par date
            ->get();//yraja3 koll
    }

    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required|max:100',
            'content' => 'nullable',
            'priority' => 'nullable'
        ]);
    
        return Note::create([
            'title' => $request->title,
            'content' => $request->content,
            'priority' => $request->priority,
            'user_id' => auth()->id()
        ]);
    }
    public function update(Request $request, $id)
    {
        $note = Note::findOrFail($id);
        if ($note->user_id != $request->user()->id) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }
        $note->update($request->all());
        return $note;
    }
    public function destroy(Request $request, $id)
    {
        $note = Note::findOrFail($id);

        if ($note->user_id != $request->user()->id) {//lezm ykoun id t3 user t3 note houwa bidou id t3 user connecte
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $note->delete();
        return response()->json(['message' => 'Deleted']);

    }
    
}

