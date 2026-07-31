<?php

namespace App\Http\Controllers;

use App\Events\MessageSent;
use App\Models\Message;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class ChatController extends Controller
{
    public function index(Request $request)
    {
        $users = User::where('id', '!=', Auth::id())->get();

        $receiver = null;
        $messages = [];

        if ($request->has('user')) {
            $receiver = User::find($request->user);

            $messages = Message::where(function ($query) use ($request) {
                $query->where('sender_id', Auth::id())
                    ->where('receiver_id', $request->user);
            })->orWhere(function ($query) use ($request) {
                $query->where('sender_id', $request->user)
                    ->where('receiver_id', Auth::id());
            })->orderBy('created_at', 'asc')
                ->get();
        }

        return view('chat', compact('users', 'receiver', 'messages'));
    }

    public function getMessages($userId)
    {
        $messages = Message::where(function ($query) use ($userId) {
            $query->where('sender_id', Auth::id())
                ->where('receiver_id', $userId);
        })->orWhere(function ($query) use ($userId) {
            $query->where('sender_id', $userId)
                ->where('receiver_id', Auth::id());
        })->orderBy('created_at', 'asc')
            ->get();

        return response()->json($messages);
    }

    public function sendMessage(Request $request)
    {
        $request->validate([
            'receiver_id' => 'required|exists:users,id',
            'message' => 'required|string|max:5000',
        ]);

        $message = Message::create([
            'sender_id' => Auth::id(),
            'receiver_id' => $request->receiver_id,
            'message' => $request->message,
        ]);

        try {
            broadcast(new MessageSent($message));
        } catch (\Throwable $e) {
            // Broadcasting failure should not block message delivery.
        }

        return response()->json(['success' => true, 'message' => $message]);
    }
}
