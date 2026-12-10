{
  config,
  lib,
  pkgs,
  ...
}: {
  languages.javascript = {
    enable = true;
    package = pkgs.nodejs_22;
    npm.enable = true;
    lsp = {
      enable = true;
      package = pkgs.vtsls;
    };
  };

  # Note sync reads .env at runtime so the Vivere token stays out of the Nix store.
  dotenv.disableHint = true;

  packages = with pkgs; [
    git
    marksman
    yaml-language-server
  ];

  scripts.quartz.exec = "./quartz/bootstrap-cli.mjs";

  tasks = {
    "garden:setup".exec = "npm ci";
    "garden:sync-notes".exec = "npm run sync:notes";
    "garden:build".exec = "npm run build";
    "garden:dev".exec = "npm run dev";
    "garden:check".exec = "npm run check";
    "garden:format".exec = "npm run format";
    "garden:test" = {
      exec = "npm test";
      before = ["devenv:enterTest"];
    };
  };

  processes = lib.mkIf (!config.devenv.isTesting) {
    frontend.exec = "npm run dev";
  };

  git-hooks.package = pkgs.prek;
  git-hooks.hooks = {
    alejandra.enable = true;
    check-yaml.enable = true;

    garden-prettier = {
      enable = true;
      name = "Prettier (npm)";
      entry = "npm exec --no -- prettier --check --ignore-unknown --";
      files = "\\.(css|html|[cm]?js|json|md|scss|tsx?|ya?ml)$";
    };
  };

  enterShell = ''
    echo "Garden dev shell (Node ${pkgs.nodejs_22.version})"
    echo "Install dependencies: devenv tasks run garden:setup"
    echo "Start Quartz: devenv up"
  '';
}
