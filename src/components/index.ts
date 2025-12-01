import UnioneNoticeView from './notice-icon/noticeView.vue'
import UnioneAvatar from './avatar/index.vue'
import UnioneBreadcrumb from './breadcrumb/index.vue'

export default {
  install(app: any, options: any) {
    // 配置此应用
    app.component('UnioneAvatar', UnioneAvatar)
    app.component('UnioneNoticeView', UnioneNoticeView)
    app.component('UnioneBreadcrumb', UnioneBreadcrumb)
  }
}
