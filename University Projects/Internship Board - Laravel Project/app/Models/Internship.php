<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Internship extends Model
{
    use HasFactory;

    protected $fillable = [
        'title',
        'company',
        'description',
        'location',
        'deadline',
        'is_open',
    ];


    protected function casts(): array
    {
        return [
            'deadline' => 'date',
            'is_open' => 'boolean',
        ];
    }

    public function applications(): HasMany
    {
        return $this->hasMany(Application::class);
    }

    public function applicants(): BelongsToMany
    {
        return $this->belongsToMany(User::class, 'applications');
    }

    public function scopeFilter(Builder $query, array $filters): void
    {
        $search = trim($filters['search'] ?? '');

        if ($search !== '') {
            $query->where(function ($query) use ($search) {
                $query->where('title', 'like', '%' . $search . '%')
                    ->orWhere('company', 'like', '%' . $search . '%');
            });
        }

        $location = trim($filters['location'] ?? '');

        if ($location !== '') {
            $query->where('location', 'like', '%' . $location . '%');
        }
    }

    public function scopeOpenOnly(Builder $query): void
    {
        $query->where('is_open', true)
            ->whereDate('deadline', '>=', today());
    }

    public function isOpen(): bool
    {
        return $this->is_open && $this->deadline >= today();
    }
}
