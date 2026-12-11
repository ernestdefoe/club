import Extend from 'flarum/common/extenders';
import Model from 'flarum/common/Model';
import Discussion from 'flarum/common/models/Discussion';
import { Club, Pick } from './models';

export default [
  new Extend.Store().add('clubs', Club).add('club-picks', Pick),

  new Extend.Model(Club)
    .attribute('name')
    .attribute('description')
    .attribute('memberCount')
    .attribute('createdAt', Model.transformDate)
    .attribute('viewerRole')
    .attribute('canEdit')
    .attribute('canJoin')
    .hasOne('user')
    .hasMany('picks'),

  new Extend.Model(Pick)
    .attribute('month')
    .attribute('sections')
    .attribute('viewerDone')
    .attribute('progress')
    .hasOne('club')
    .hasOne('discussion')
    .hasOne('media'),

  new Extend.Model(Discussion).hasOne('clubPick'),

  new Extend.Routes().add('clubs', '/clubs', () => import('./components/ClubsPage')).add('club', '/clubs/:id', () => import('./components/ClubPage')),
];
