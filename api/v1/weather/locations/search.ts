import { handleWeatherApi } from '../../../../server/weatherApiHandler';

export default function handler(req: any, res: any) {
  return handleWeatherApi(req, res, 'locations');
}
