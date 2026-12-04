-- Ajusta a barra de status (lualine) so na janela usada para o print:
-- caminho completo a partir de Github-Projects, hora vinda de vim.g.print_hora
-- e sem o contador de atualizacoes de plugins.
vim.defer_fn(function()
  local lualine = require("lualine")
  local c = lualine.get_config()
  c.sections.lualine_c = {
    { "filetype", icon_only = true, separator = "", padding = { left = 1, right = 0 } },
    { LazyVim.lualine.pretty_path({ length = 0 }) },
  }
  c.sections.lualine_x = {}
  c.sections.lualine_z = {
    function()
      return "\u{f43a} " .. vim.g.print_hora
    end,
  }
  lualine.setup(c)
end, 1500)
