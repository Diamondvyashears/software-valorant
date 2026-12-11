using System;
using System.Collections.Generic;
using System.Linq;

namespace softwarevalorant;

public static class BuildInfo
{
    public const string Version = "d72a-c29c65";
    private static readonly string[] TOPICS = { "core", "utils", "misc" };

public static IReadOnlyList<string> Head()
        => TOPICS.Take(2).ToArray();
}
// nwn4-fd9d
