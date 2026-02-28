class HomeController < ApplicationController
  def index
    video_paths = video_paths_from_public
    render inertia: {
      video_paths: video_paths,
      reel_count: video_paths.length
    }
  end

  private

  def video_paths_from_public
    dir = Rails.root.join("public/videos/brainrot")
    return [] unless Dir.exist?(dir)

    Dir.glob(dir.join("*.mp4"))
      .map { |f| "/videos/brainrot/#{File.basename(f)}" }
      .sort
  end
end
