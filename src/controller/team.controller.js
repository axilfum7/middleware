import Team from '../schema/team.schema.js';
import asyncHandler from '../utils/async-handler.js';
import { ApiError } from '../utils/custom-error.js';
import { successRes } from '../utils/success-response.js';

class TeamController {
    create = asyncHandler(async (req, res) => {
        const { name } = req.body;
        const existsTeam = await Team.findOne({ name });
        if (existsTeam){
            throw new ApiError(409, 'the team already exists');
        }
        const newTeam = await Team.create(req.body);
        return successRes(res, newTeam, 201);
    });
}

export default new TeamController();