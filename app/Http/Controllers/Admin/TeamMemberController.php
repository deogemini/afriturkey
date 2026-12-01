<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Admin\Concerns\StoresUploads;
use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\SaveTeamMemberRequest;
use App\Models\TeamMember;
use Illuminate\Http\JsonResponse;

class TeamMemberController extends Controller
{
    use StoresUploads;

    public function index(): JsonResponse
    {
        return response()->json(['data' => TeamMember::query()->orderBy('sort_order')->get()]);
    }

    public function store(SaveTeamMemberRequest $request): JsonResponse
    {
        $data = $request->safe()->except('photo_file');
        $data['photo'] = $this->storeUpload($request->file('photo_file'), 'team');

        return response()->json(['data' => TeamMember::query()->create($data)], 201);
    }

    public function update(SaveTeamMemberRequest $request, TeamMember $teamMember): JsonResponse
    {
        $data = $request->safe()->except('photo_file');
        $data['photo'] = $this->storeUpload($request->file('photo_file'), 'team', $teamMember->photo);
        $teamMember->update($data);

        return response()->json(['data' => $teamMember->fresh()]);
    }

    public function destroy(TeamMember $teamMember): JsonResponse
    {
        $this->deleteUpload($teamMember->photo);
        $teamMember->delete();

        return response()->json(['data' => null]);
    }
}
