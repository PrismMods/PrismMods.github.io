#if UNITY_EDITOR
using UnityEditor;
using UnityEditor.SceneManagement;
using UnityEngine;

static class LoaderBuild
{
    static void Run()
    {
        var scene = EditorSceneManager.NewScene(NewSceneSetup.EmptyScene);
        var camera = new GameObject("Camera").AddComponent<Camera>();
        (camera.clearFlags, camera.backgroundColor) = (CameraClearFlags.SolidColor, Color.black);
        EditorSceneManager.SaveScene(scene, "Assets/Shots.unity");
        PlayerSettings.colorSpace = ColorSpace.Gamma;
        PlayerSettings.fullScreenMode = FullScreenMode.Windowed;
        PlayerSettings.runInBackground = true;
        PlayerSettings.SplashScreen.show = false;
        PlayerSettings.stripEngineCode = false;
        PlayerSettings.SetManagedStrippingLevel(UnityEditor.Build.NamedBuildTarget.Standalone, ManagedStrippingLevel.Disabled);
        var built = BuildPipeline.BuildPlayer(new[] { "Assets/Shots.unity" }, "Player/Shots.app", BuildTarget.StandaloneOSX, BuildOptions.None);
        EditorApplication.Exit(built.summary.result == UnityEditor.Build.Reporting.BuildResult.Succeeded ? 0 : 1);
    }
}
#endif
