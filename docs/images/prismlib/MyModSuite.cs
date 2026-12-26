using System.Collections.Generic;
using System.Linq;
using PrismLib.UI.Toolkit;
using UnityEngine;
using UnityEngine.UIElements;

// The menu that prismlib/docs/suite-shell.md describes, of a mod that does not exist. render.sh compiles it for PrismLib's pictures only.
public sealed class MyModSuite : SuiteAdapter
{
    public SuiteShell Shell;
    readonly Facet.Host _host = Facet.Host.Create("MyMod", o => { o.Theme = Facet.Theme.FromAccent(new Color32(0x7F, 0xA8, 0xFF, 255)); o.SansFonts = Suite.SansFonts(); });
    bool _on = true, _shown = true;
    readonly Dictionary<string, object> _values = new Dictionary<string, object> { ["Show overlay"] = true, ["Opacity"] = 0.8f, ["Size"] = 1, ["Show in menus"] = false };

    public override Facet.Host Host => _host;
    public override string WindowId => "mymod.menu";
    public override string Title => "My Mod";
    public override string Version => "v1.0.0";
    public override string HomePage => "general";
    public override Vector2 Size => new Vector2(780f, 460f);
    public override float RailWidth => 150f;
    public override Facet.Bind<bool> Master => Facet.Bind.To(() => _on, v => _on = v);
    public override string MasterLabel => "Mod enabled";

    static SuiteCategory Category(string key, string label, int group, params string[] tabs) => new SuiteCategory
    {
        Key = key, Label = label, Group = group, Tabs = tabs.Length > 0,
        Pages = () => tabs.Length == 0 ? new[] { new SuitePage { Key = key, Label = label } } : tabs.Select(t => new SuitePage { Key = key + "." + t, Label = t }).ToArray(),
    };

    public override IList<SuiteCategory> Categories() => new[]
    {
        Category("general", "General", 0), Category("overlay", "Overlay", 0, "Appearance", "Position", "Debug"), Category("settings", "Settings", 2),
    };

    public override void BuildPage(VisualElement panel, SuitePage page) => Shell.FeatureFrame(panel, page.Label, Facet.Bind.To(() => _shown, v => _shown = v), null, c =>
        Facet.Form.Build(c, new List<Facet.Field>
        {
            Field("Opacity", Facet.FieldKind.Float, max: 1f), Field("Size", Facet.FieldKind.Choice, new[] { "Small", "Medium", "Large" }), Field("Show in menus", Facet.FieldKind.Bool),
        }, o => o.Cards = true));

    Facet.Field Field(string label, Facet.FieldKind kind, string[] options = null, float max = 0f) => new Facet.Field
        { Group = "Look", Label = label, Kind = kind, Get = () => _values[label], Set = v => _values[label] = v, Options = options, Min = 0f, Max = max };
}
