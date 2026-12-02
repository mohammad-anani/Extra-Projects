<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Application extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'internship_id',
        'motivation_letter',
        'cv_path',
        'status',
        'reviewed_by',
        'reviewed_at',
    ];

    protected $hidden = [
        'cv_path',
    ];

    protected $appends = [
        'cv_url',
    ];

    protected function casts(): array
    {
        return [
            'reviewed_at' => 'datetime',
        ];
    }


    protected function cvUrl(): Attribute
    {
        return Attribute::get(function () {
            if ($this->cv_path === null || $this->getKey() === null) {
                return null;
            }

            return route('applications.cv', $this);
        });
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function internship(): BelongsTo
    {
        return $this->belongsTo(Internship::class);
    }

    public function reviewer(): BelongsTo
    {
        return $this->belongsTo(User::class, 'reviewed_by');
    }
}
