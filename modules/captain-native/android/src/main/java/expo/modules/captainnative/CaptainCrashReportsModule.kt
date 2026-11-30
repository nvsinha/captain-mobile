package expo.modules.captainnative

import expo.modules.kotlin.exception.CodedException
import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition

/** JavaScript's door to the phone's crash reports (CaptainCrashReports.kt). */
class CaptainCrashReportsModule : Module() {
  private val context
    get() = appContext.reactContext ?: throw CodedException("React context is unavailable.")

  override fun definition() = ModuleDefinition {
    Name("CaptainCrashReports")

    OnCreate {
      // Normally installed earlier by CaptainCrashReportsPackage; this covers a host without it.
      appContext.reactContext?.let { CaptainCrashReports.install(it) }
    }

    Function("setContext") { route: String, log: String ->
      CaptainCrashReports.setContext(route, log)
    }

    Function("recordJsCrash") { error: String, stack: String, fatal: Boolean ->
      CaptainCrashReports.recordJsCrash(context, error, stack, fatal)
    }

    AsyncFunction("listReports") {
      CaptainCrashReports.list(context)
    }

    AsyncFunction("deleteReport") { id: String ->
      CaptainCrashReports.delete(context, id)
    }
  }
}
